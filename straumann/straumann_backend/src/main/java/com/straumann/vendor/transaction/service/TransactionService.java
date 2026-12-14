package com.straumann.vendor.transaction.service;

import com.straumann.common.PaginationRes;
import com.straumann.common.file.excel.ExcelUtil;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.excel.ExcelWriter;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import com.straumann.user.auth.service.VendorScopeService;
import com.straumann.vendor.transaction.dto.req.*;
import com.straumann.vendor.transaction.dto.res.GetTransactionHistoryRes;
import com.straumann.vendor.transaction.mapper.TransactionMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.openpdf.text.*;
import org.openpdf.text.pdf.BaseFont;
import org.openpdf.text.pdf.PdfPCell;
import org.openpdf.text.pdf.PdfPTable;
import org.openpdf.text.pdf.PdfWriter;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StreamUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.common.file.eums.Type.*;
import static com.straumann.common.file.pdf.PdfFormatter.formatNumber;
import static com.straumann.common.file.pdf.PdfFormatter.nvl;

@Service
@RequiredArgsConstructor
@Slf4j
public class TransactionService {
    private static final int INSERT_BATCH_SIZE = 500;

    private final TransactionMapper transactionMapper;
    private final AuthMapper authMapper;
    private final VendorScopeService vendorScopeService;
    private final ExcelUtil excelUtil;
    private final FileValidator fileValidator;

    @Transactional
    public Void uploadTransactionFile(LoginRes user, MultipartFile balanceFile, MultipartFile saleFile, MultipartFile paymentFile) throws Exception {
        // 파일 검증 (null이 아닌 파일만)
        if (balanceFile != null) {
            fileValidator.validateExcelFile(balanceFile, user);
        }
        if (saleFile != null) {
            fileValidator.validateExcelFile(saleFile, user);
        }
        if (paymentFile != null) {
            fileValidator.validateExcelFile(paymentFile, user);
        }

        // 잔액 파일 처리
        if (balanceFile != null) {
            String identifyNum = String.format(
                    "%s_%s_%s_%s",
                    user.getUid(),
                    BALANCE.name(),
                    balanceFile.getOriginalFilename(),
                    LocalDateTime.now()
            );
            try(InputStream is = balanceFile.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
                Sheet sheet = workbook.getSheetAt(0);
                if(sheet == null) {
                    log.warn("uploadTransactionFile 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "잔액파일 시트가없습니다.", LocalDateTime.now(), user.getUid());
                    throw new CommonExceptions(NO_SHEET);
                }
                Map<String, Integer> headerMap = excelUtil.createHeaderMap(sheet);
                List<InsertBalanceReq> insertBalanceReqList = excelUtil.readSheet(sheet, ctx -> {
                    Row row = ctx.getRow();
                    int r = ctx.getRowIndex();

                    return InsertBalanceReq.builder()
                            .excelRowNum(r + 1)
                            .account(excelUtil.getString(row, headerMap, "Customer"))
                            .xAmountInLocalCurrency(excelUtil.getInteger(row, headerMap, "Total balance in LC"))
                            .baseDate(excelUtil.getDateTime(row, headerMap, "기준일"))
                            .identifyKey(identifyNum)
                            .address(excelUtil.getString(row, headerMap, "Address  (2)"))
                            .country(excelUtil.getString(row, headerMap, "Country"))
                            .currency(excelUtil.getString(row, headerMap, "Currency"))
                            .withIn90Days(excelUtil.getInteger(row, headerMap, "To 0"))
                            .days91_120Balance(excelUtil.getInteger(row, headerMap, "From 1 To 30"))
                            .days121_150Balance(excelUtil.getInteger(row, headerMap, "From 31 To 60"))
                            .days151_180Balance(excelUtil.getInteger(row, headerMap, "From 61 To 90"))
                            .days181_210Balance(excelUtil.getInteger(row, headerMap, "From 91 To 120"))
                            .over211DaysBalance(excelUtil.getInteger(row, headerMap, "From 121"))
                            .build();
                });
                insertInBatches(insertBalanceReqList, transactionMapper::insertBalanceList);
                log.info("잔액 파일 업로드 완료 - user : {}, 처리된 행 수 : {}", user.getUid(), insertBalanceReqList.size());
            }
        }

        // 매출 파일 처리
        if (saleFile != null) {
            String identifyNum = String.format(
                    "%s_%s_%s_%s",
                    user.getUid(),
                    SALES.name(),
                    saleFile.getOriginalFilename(),
                    LocalDateTime.now()
            );
            try(InputStream is = saleFile.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
                Sheet sheet = workbook.getSheetAt(0);
                if(sheet == null) {
                    log.warn("uploadTransactionFile 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "매출파일 시트가없습니다.", LocalDateTime.now(), user.getUid());
                    throw new CommonExceptions(NO_SHEET);
                }
                Map<String, Integer> headerMap = excelUtil.createHeaderMap(sheet);
                List<InsertSaleHistoryReq> insertSaleHistoryReqList = excelUtil.readSheet(sheet, ctx -> {
                    if (ctx.getRowIndex() < 2) {
                        return null;
                    }

                    Row row = ctx.getRow();
                    String soldToParty = excelUtil.getString(row, headerMap, "Sold-To Party");
                    if (soldToParty == null || soldToParty.isBlank()) {
                        log.warn("매출 업로드 - Sold-To Party 비어 있어 건너뜀 - excelRow : {}", ctx.getRowIndex() + 1);
                        return null;
                    }

                    return InsertSaleHistoryReq.builder()
                            .excelRowNum(ctx.getRowIndex() + 1)
                            .soldToParty(soldToParty)
                            .description(excelUtil.getString(row, headerMap, "Material detail"))
                            .material(excelUtil.getString(row, headerMap, "Material"))
                            .createdOn(excelUtil.getDateTime(row, headerMap, "Calendar Day"))
                            .identifyKey(identifyNum)
                            .vendorName(excelUtil.getString(row, headerMap, "거래처 이름"))
                            .sdInvoiceNo(excelUtil.getString(row, headerMap, "SD Invoice No."))
                            .netSalesLc(excelUtil.getInteger(row, headerMap, "Net Sales LC"))
                            .invoicedQuantity(excelUtil.getInteger(row, headerMap, "Invoiced Quantity"))
                            .taxAmountLc(excelUtil.getInteger(row, headerMap, "Tax Amount LC"))
                            .avgNetPriceLc(excelUtil.getInteger(row, headerMap, "Avg. Net Price LC"))
                            .pricePerUnit(excelUtil.getInteger(row, headerMap, "Price per Unit (incl. Tax)"))
                            .invoicedAmount(excelUtil.getInteger(row, headerMap, "Invoiced Amount"))
                            .build();

                });
                insertInBatches(insertSaleHistoryReqList, transactionMapper::insertSaleHistoryList);
                log.info("매출 파일 업로드 완료 - user : {}, 처리된 행 수 : {}", user.getUid(), insertSaleHistoryReqList.size());
            }
        }

        // 입금 파일 처리
        if (paymentFile != null) {
            String identifyNum = String.format(
                    "%s_%s_%s_%s",
                    user.getUid(),
                    PAYMENT.name(),
                    paymentFile.getOriginalFilename(),
                    LocalDateTime.now()
            );
            try(InputStream is = paymentFile.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
                Sheet sheet = workbook.getSheetAt(0);
                if(sheet == null) {
                    log.warn("uploadTransactionFile 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "입금파일 시트가없습니다.", LocalDateTime.now(), user.getUid());
                    throw new CommonExceptions(NO_SHEET);
                }
                Map<String, Integer> headerMap = excelUtil.createHeaderMap(sheet);
                List<InsertPaymentHistoryReq> insertPaymentHistoryReqList = excelUtil.readSheet(sheet, ctx -> {
                    Row row = ctx.getRow();
                    int r = ctx. getRowIndex();

                    return InsertPaymentHistoryReq.builder()
                            .excelRowNum(r + 1)
                            .account(excelUtil.getString(row, headerMap, "Account"))
                            .amountInLocalCurrency(excelUtil.getInteger(row, headerMap, "합계 : Amount in local currency"))
                            .documentDate(excelUtil.getDateTime(row, headerMap, "Document Date"))
                            .identifyKey(identifyNum)
                            .build();

                });
                insertInBatches(insertPaymentHistoryReqList, transactionMapper::insertPaymentHistoryList);
                log.info("입금 파일 업로드 완료 - user : {}, 처리된 행 수 : {}", user.getUid(), insertPaymentHistoryReqList.size());
            }
        }

        return null;
    }

    private <T> void insertInBatches(List<T> list, Consumer<List<T>> inserter) {
        if (list == null || list.isEmpty()) {
            return;
        }
        for (int i = 0; i < list.size(); i += INSERT_BATCH_SIZE) {
            int end = Math.min(i + INSERT_BATCH_SIZE, list.size());
            inserter.accept(list.subList(i, end));
        }
    }

    @Transactional(readOnly = true)
    public PaginationRes<GetTransactionHistoryRes> getTransactionHistory(LoginRes user, GetTransactionHistoryReq req) {
        List<GetTransactionHistoryRes> fullList = getTransactionHistoryList(user, req);

        int page = req.getPage();
        int size = req.getLimit();

        int offset = (page - 1) * size;
        int endIndex = Math.min(offset + size, fullList.size());

        List<GetTransactionHistoryRes> pageList =
                offset >= fullList.size() ? Collections.emptyList() : fullList.subList(offset, endIndex);

        long totalCount = fullList.size();
        int totalPage = (int) Math.ceil((double) totalCount / size);

        return PaginationRes.<GetTransactionHistoryRes>builder()
                .list(pageList)
                .page(page)
                .size(size)
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional(readOnly = true)
    public List<GetTransactionHistoryRes> getTransactionHistoryList(LoginRes user, GetTransactionHistoryReq req) {
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            req.setCode(user.getUid());
        }
        if (!req.getCode().isBlank() && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("getTransactionHistoryList 에러 [접근 권한 없음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        YearMonth startYm = YearMonth.of(req.getStartYear(), req.getStartMonth());
        YearMonth endYm = YearMonth.of(req.getEndYear(), req.getEndMonth());

        LocalDateTime startDate = startYm.atDay(1).atStartOfDay();
        LocalDateTime endDate = endYm.plusMonths(1).atDay(1).atStartOfDay();

        LocalDateTime balanceStart = startYm.atDay(1).atStartOfDay();
        LocalDateTime balanceEnd = startYm.plusMonths(1).atDay(1).atStartOfDay();

        List<TransactionHistoryRow> rawList = transactionMapper.getTransactionHistory(
                user,
                req.getCode(),
                startDate,
                endDate,
                balanceStart,
                balanceEnd
        );

        List<GetTransactionHistoryRes> fullList = new ArrayList<>();
        long currentBalance = 0L;

        for (TransactionHistoryRow row : rawList) {
            if (row.getInitialBalance() != null) {
                currentBalance = row.getInitialBalance();
            }

            if (row.getInvoicedAmount() != null) {
                currentBalance += row.getInvoicedAmount();
            }

            if (row.getPayment() != null) {
                currentBalance += row.getPayment();
            }

            fullList.add(GetTransactionHistoryRes.builder()
                    .calendarDay(row.getCalendarDay())
                    .material(row.getMaterial())
                    .invoicedAmount(row.getInvoicedAmount())
                    .invoicedQuantity(row.getInvoicedQuantity())
                    .pricePerUnit(row.getPricePerUnit())
                    .initialBalance(row.getInitialBalance())
                    .payment(row.getPayment())
                    .currentBalance(currentBalance)
                    .createdAt(row.getCreatedAt())
                    .updatedAt(row.getUpdatedAt())
                    .transactionType(row.getTransactionType())
                    .id(row.getId())
                    .identifyKey(row.getIdentifyKey())
                    .build());
        }
        return fullList;
    }

    public byte[] exportTransactionHistoryDto(
            List<GetTransactionHistoryRes> transactionHistoryList,
            LocalDate statementDate,
            String customerCode
    ) {
        final CellStyle[] numberStyleHolder = new CellStyle[1];
        final CellStyle[] quantityStyleHolder = new CellStyle[1];
        String customerName;
        if(!customerCode.isBlank()) {
            customerName = authMapper.selectVendor(customerCode).getName();
        } else {
            customerName = null;
        }


        return ExcelWriter.toXlsx(
                "거래내역",
                new String[0],
                transactionHistoryList,
                (sheet, wb) -> {

                    // =========================
                    // 1. 상단 5행 (로고 + 고객정보)
                    // =========================
                    for (int i = 0; i < 5; i++) {
                        Row row = sheet.createRow(i);
                        row.setHeightInPoints(24);
                    }

                    // 로고 삽입 (A~B열, 1~5행)
                    ExcelWriter.insertPngImage(
                            wb,
                            sheet,
                            readLogoPngBytes(),
                            0, 0,
                            2, 4
                    );

                    // 고객 정보 스타일
                    CellStyle labelStyle = wb.createCellStyle();
                    Font boldFont = wb.createFont();
                    boldFont.setBold(true);
                    labelStyle.setFont(boldFont);

                    // 고객 정보 (오른쪽)
                    Row r0 = sheet.getRow(1);
                    Row r1 = sheet.getRow(2);
                    Row r2 = sheet.getRow(3);

                    r0.createCell(5).setCellValue("StatementDate");
                    r0.getCell(5).setCellStyle(labelStyle);
                    r0.createCell(6).setCellValue(statementDate == null ? "" : statementDate.toString());

                    r1.createCell(5).setCellValue("CustomerName");
                    r1.getCell(5).setCellStyle(labelStyle);
                    r1.createCell(6).setCellValue(customerName == null ? "전체 조회" : customerName);

                    r2.createCell(5).setCellValue("CustomerCode");
                    r2.getCell(5).setCellStyle(labelStyle);
                    r2.createCell(6).setCellValue(customerCode.isBlank() ? "전체 조회" : customerCode);

                    // =========================
                    // 2. 헤더 스타일
                    // =========================
                    CellStyle headerStyle = wb.createCellStyle();
                    Font headerFont = wb.createFont();
                    headerFont.setBold(true);
                    headerStyle.setFont(headerFont);
                    headerStyle.setAlignment(HorizontalAlignment.CENTER);
                    headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
                    headerStyle.setBorderTop(BorderStyle.THIN);
                    headerStyle.setBorderBottom(BorderStyle.THIN);
                    headerStyle.setBorderLeft(BorderStyle.THIN);
                    headerStyle.setBorderRight(BorderStyle.THIN);
                    headerStyle.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
                    headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

                    // =========================
                    // 3. 헤더 (기존 2줄 → 위치만 변경)
                    // =========================
                    Row headerRow1 = sheet.createRow(5);
                    Row headerRow2 = sheet.createRow(6);

                    String[] headerTitles = {
                            "Calendar Day", "Material", "Invoiced Amount", "Invoiced Quantity",
                            "Price per Unit(incl, Tax)", "Initial Balance", "Payment", "Current Balance"
                    };

                    String[] headerUnits = {
                            "", "", "KRW", "PC", "KRW/PC", "KRW", "KRW", "KRW"
                    };

                    for (int i = 0; i < headerTitles.length; i++) {
                        Cell c1 = headerRow1.createCell(i);
                        c1.setCellValue(headerTitles[i]);
                        c1.setCellStyle(headerStyle);

                        Cell c2 = headerRow2.createCell(i);
                        c2.setCellValue(headerUnits[i]);
                        c2.setCellStyle(headerStyle);
                    }

                    headerRow1.setHeightInPoints(24);
                    headerRow2.setHeightInPoints(22);

                    // =========================
                    // 4. 열 너비
                    // =========================
                    int[] widths = {5000, 10000, 5000, 5000, 7000, 5000, 5000, 5000};
                    for (int i = 0; i < widths.length; i++) {
                        sheet.setColumnWidth(i, widths[i]);
                    }

                    sheet.setColumnWidth(5, 5000);
                    sheet.setColumnWidth(6, 7000);

                    // =========================
                    // 5. 숫자 스타일
                    // =========================
                    CellStyle numberStyle = wb.createCellStyle();
                    DataFormat format = wb.createDataFormat();
                    numberStyle.setDataFormat(format.getFormat("#,##0"));
                    numberStyle.setAlignment(HorizontalAlignment.RIGHT);

                    CellStyle quantityStyle = wb.createCellStyle();
                    quantityStyle.setDataFormat(format.getFormat("#,##0"));
                    quantityStyle.setAlignment(HorizontalAlignment.CENTER);

                    numberStyleHolder[0] = numberStyle;
                    quantityStyleHolder[0] = quantityStyle;

                    // 👉 데이터 시작 위치
                    return 7;
                },
                (row, res, wb) -> {

                    CellStyle numberStyle = numberStyleHolder[0];
                    CellStyle quantityStyle = quantityStyleHolder[0];

                    row.createCell(0).setCellValue(res.getCalendarDay() == null ? "" : res.getCalendarDay().toString());
                    row.createCell(1).setCellValue(res.getMaterial() == null ? "" : res.getMaterial());

                    if (res.getInvoicedAmount() != null) {
                        Cell cell = row.createCell(2);
                        cell.setCellValue(res.getInvoicedAmount().doubleValue());
                        cell.setCellStyle(numberStyle);
                    } else row.createCell(2).setCellValue("");

                    if (res.getInvoicedQuantity() != null) {
                        Cell cell = row.createCell(3);
                        cell.setCellValue(res.getInvoicedQuantity().doubleValue());
                        cell.setCellStyle(quantityStyle);
                    } else row.createCell(3).setCellValue("");

                    if (res.getPricePerUnit() != null) {
                        Cell cell = row.createCell(4);
                        cell.setCellValue(res.getPricePerUnit().doubleValue());
                        cell.setCellStyle(numberStyle);
                    } else row.createCell(4).setCellValue("");

                    if (res.getInitialBalance() != null) {
                        Cell cell = row.createCell(5);
                        cell.setCellValue(res.getInitialBalance().doubleValue());
                        cell.setCellStyle(numberStyle);
                    } else row.createCell(5).setCellValue("");

                    if (res.getPayment() != null) {
                        Cell cell = row.createCell(6);
                        cell.setCellValue(res.getPayment().doubleValue());
                        cell.setCellStyle(numberStyle);
                    } else row.createCell(6).setCellValue("");

                    if (res.getCurrentBalance() != null) {
                        Cell cell = row.createCell(7);
                        cell.setCellValue(res.getCurrentBalance().doubleValue());
                        cell.setCellStyle(numberStyle);
                    } else row.createCell(7).setCellValue("");
                }
        );
    }

    private byte[] readLogoPngBytes() {
        try {
            ClassPathResource resource =
                    new ClassPathResource("static/assets/icons/logo_group.jpg");

            return StreamUtils.copyToByteArray(resource.getInputStream());
        } catch (IOException e) {
            throw new RuntimeException("로고 이미지 읽기 실패", e);
        }
    }

    public byte[] exportTransactionHistoryDataPdf(List<GetTransactionHistoryRes> list,
                                                  LocalDate statementDate,
                                                  String customerCode
    ) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            String customerName;
            if(!customerCode.isBlank()) {
                customerName = authMapper.selectVendor(customerCode).getName();
            } else {
                customerName = null;
            }

            Document document = new Document(PageSize.A4.rotate(), 20, 20, 20, 20);
            PdfWriter.getInstance(document, baos);
            document.open();

            // ✅ 폰트 (Noto Sans KR 추천)
            BaseFont baseFont = BaseFont.createFont(
                    "/fonts/Pretendard-Regular.ttf",
                    BaseFont.IDENTITY_H,
                    BaseFont.EMBEDDED
            );

            org.openpdf.text.Font headerFont = new org.openpdf.text.Font(baseFont, 9, org.openpdf.text.Font.BOLD);
            org.openpdf.text.Font bodyFont = new org.openpdf.text.Font(baseFont, 8, org.openpdf.text.Font.NORMAL);
            org.openpdf.text.Font infoLabelFont = new org.openpdf.text.Font(baseFont, 9, org.openpdf.text.Font.BOLD);
            org.openpdf.text.Font infoValueFont = new org.openpdf.text.Font(baseFont, 9, org.openpdf.text.Font.NORMAL);

            // =========================
            // 1. 상단 로고 + 부가정보
            // =========================
            PdfPTable topTable = new PdfPTable(2);
            topTable.setWidthPercentage(100);
            topTable.setWidths(new float[]{1.5f, 3.5f});
            topTable.setSpacingAfter(12f);

            PdfPCell logoCell = new PdfPCell();
            logoCell.setBorder(Rectangle.NO_BORDER);
            logoCell.setVerticalAlignment(Element.ALIGN_MIDDLE);
            logoCell.setPadding(0);

            Image logo = Image.getInstance(readLogoPngBytes());
            logo.scaleToFit(120, 60);
            logoCell.addElement(logo);

            PdfPCell infoCell = new PdfPCell();
            infoCell.setBorder(Rectangle.NO_BORDER);
            infoCell.setHorizontalAlignment(Element.ALIGN_RIGHT);
            infoCell.setVerticalAlignment(Element.ALIGN_MIDDLE);

            PdfPTable infoTable = new PdfPTable(2);
            infoTable.setWidthPercentage(30);
            infoTable.setHorizontalAlignment(Element.ALIGN_RIGHT);
            infoTable.setWidths(new float[]{0.9f, 1.1f});

            addInfoRow(infoTable, "StatementDate",
                    statementDate == null ? "" : statementDate.toString(),
                    infoLabelFont, infoValueFont);

            addInfoRow(infoTable, "CustomerName",
                    customerName == null ? "전체 조회" : customerName,
                    infoLabelFont, infoValueFont);

            addInfoRow(infoTable, "CustomerCode",
                    customerCode.isBlank() ? "전체 조회" : customerCode,
                    infoLabelFont, infoValueFont);


            infoCell.addElement(infoTable);

            topTable.addCell(logoCell);
            topTable.addCell(infoCell);

            document.add(topTable);

            // ✅ 제목
            Paragraph title = new Paragraph("거래내역", new org.openpdf.text.Font(baseFont, 14, org.openpdf.text.Font.BOLD));
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(10f);
            document.add(title);

            // ✅ 컬럼 정의
            String[] headerTitles = {
                    "Calendar Day", "Material", "Invoiced Amount", "Invoiced Quantity",
                    "Price per Unit(incl, Tax)", "Initial Balance", "Payment", "Current Balance"
            };

            String[] headerUnits = {
                    "", "", "KRW", "PC", "KRW/PC", "KRW", "KRW", "KRW"
            };

            PdfPTable table = new PdfPTable(headerTitles.length);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{2, 5, 2, 2, 3, 2, 2, 2});

            // 1행: 제목
            for (int i = 0; i < headerTitles.length; i++) {
                PdfPCell cell = new PdfPCell(new Phrase(headerTitles[i], headerFont));
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
                cell.setBackgroundColor(new java.awt.Color(220, 220, 220));
                cell.setPadding(5);
                table.addCell(cell);
            }

            // 2행: 단위
            for (int i = 0; i < headerUnits.length; i++) {
                PdfPCell cell = new PdfPCell(new Phrase(headerUnits[i], headerFont));
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
                cell.setBackgroundColor(new java.awt.Color(220, 220, 220));
                cell.setPadding(5);
                table.addCell(cell);
            }

            // ✅ 데이터
            for (GetTransactionHistoryRes res : list) {
                table.addCell(createCell(nvl(res.getCalendarDay()), bodyFont, Element.ALIGN_CENTER));
                table.addCell(createCell(nvl(res.getMaterial()), bodyFont, Element.ALIGN_LEFT));

                table.addCell(createCell(formatNumber(res.getInvoicedAmount()), bodyFont, Element.ALIGN_RIGHT));
                table.addCell(createCell(formatNumber(res.getInvoicedQuantity()), bodyFont, Element.ALIGN_CENTER));
                table.addCell(createCell(formatNumber(res.getPricePerUnit()), bodyFont, Element.ALIGN_RIGHT));
                table.addCell(createCell(formatNumber(res.getInitialBalance()), bodyFont, Element.ALIGN_RIGHT));
                table.addCell(createCell(formatNumber(res.getPayment()), bodyFont, Element.ALIGN_RIGHT));
                table.addCell(createCell(formatNumber(res.getCurrentBalance()), bodyFont, Element.ALIGN_RIGHT));
            }

            document.add(table);
            document.close();

            return baos.toByteArray();

        } catch (Exception e) {
            log.error("PDF 생성 실패", e);
            throw new RuntimeException("PDF 생성 실패", e);
        }
    }

    private PdfPCell createCell(String text, org.openpdf.text.Font font, int align) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setHorizontalAlignment(align);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(5);
        return cell;
    }

    private void addInfoRow(
            PdfPTable table,
            String label,
            String value,
            org.openpdf.text.Font labelFont,
            org.openpdf.text.Font valueFont
    ) {
        PdfPCell labelCell = new PdfPCell(new Phrase(label, labelFont));
        labelCell.setBorder(Rectangle.NO_BORDER);
        labelCell.setHorizontalAlignment(Element.ALIGN_LEFT);
        labelCell.setPadding(3);

        PdfPCell valueCell = new PdfPCell(new Phrase(value, valueFont));
        valueCell.setBorder(Rectangle.NO_BORDER);
        valueCell.setHorizontalAlignment(Element.ALIGN_LEFT);
        valueCell.setPadding(3);

        table.addCell(labelCell);
        table.addCell(valueCell);
    }

    @Transactional
    public Void deleteTransactionHistory(LoginRes user, DeleteTransactionHistoryReq req) {
        int deleteCount = transactionMapper.deleteTransactionHistory(req);
        if(deleteCount <= 0) {
            log.warn("deleteTransactionHistory에러 [아무것도 삭제되지 않음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return null;
    }

    @Transactional
    public Void deleteTransactionHistoryPerIdentifyKey(LoginRes user, DeleteTransactionHistoryPerIdentifyKey req) {
        int deleteCount = transactionMapper.deleteTransactionHistoryPerIdentifyKey(req);
        if(deleteCount <= 0) {
            log.warn("deleteTransactionHistoryPerIdentifyKey에러 [아무것도 삭제되지 않음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return null;
    }
}
