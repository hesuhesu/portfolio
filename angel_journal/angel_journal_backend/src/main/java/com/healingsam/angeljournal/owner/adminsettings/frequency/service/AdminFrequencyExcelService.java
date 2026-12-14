package com.healingsam.angeljournal.owner.adminsettings.frequency.service;

import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.req.AdminFrequencySearchReq;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.AdminFrequencyGenderDataRes;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.AdminFrequencyMedicineDataRes;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.AdminFrequencySearchWrapperRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

/**
 * 다빈도 약품현황 엑셀 다운로드 Service
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AdminFrequencyExcelService {

    private final AdminFrequencyService adminFrequencyService;

    /**
     * 다빈도 약품현황 엑셀 파일 생성
     *
     * @param request 검색 조건
     * @return 엑셀 파일 ByteArrayResource
     * @throws IOException 파일 생성 오류
     */
    public ByteArrayResource generateExcel(AdminFrequencySearchReq request) throws IOException {
        log.info("다빈도 약품현황 엑셀 생성 시작");

        // 데이터 조회
        AdminFrequencySearchWrapperRes data = adminFrequencyService.findMedicineUsageStats(request);

        // 엑셀 생성
        try (XSSFWorkbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {

            Sheet sheet = workbook.createSheet("다빈도 약품현황");

            // 스타일 생성
            CellStyle headerStyle = AdminExcelUtils.createHeaderStyle(workbook);
            CellStyle dataStyle = AdminExcelUtils.createDataStyle(workbook);
            CellStyle mergedCellStyle = AdminExcelUtils.createMergedCellStyle(workbook);

            int rowIndex = 0;

            // 제목 및 검색 조건 작성
            rowIndex = writeTitle(sheet, request, data, rowIndex, workbook);

            // 빈 행
            rowIndex++;

            // 테이블 헤더
            rowIndex = writeTableHeader(sheet, headerStyle, rowIndex, request);

            // 데이터 작성
            rowIndex = writeData(sheet, data.getMedicines(), dataStyle, mergedCellStyle, rowIndex, request);

            // 합계 작성
            rowIndex = writeSummary(sheet, data.getSummary(), headerStyle, dataStyle, rowIndex, request);

            // 열 너비 설정 && 가운데 정렬
            sheet.setColumnWidth(0, ExcelUtils.excelWidthToPoiWidth(60));
            // A열(약품명 컬럼) 가운데 정렬 적용
            ExcelUtils.alignColumnCenter(sheet, 0);
            for (int i = 1; i <= ExcelUtils.getColumnIndex("S"); i++) {
                sheet.setColumnWidth(i, ExcelUtils.excelWidthToPoiWidth(13));
                ExcelUtils.alignColumnCenter(sheet, i);
            }

            workbook.write(outputStream);
            log.info("다빈도 약품현황 엑셀 생성 완료");

            return new ByteArrayResource(outputStream.toByteArray());
        }
    }

    /**
     * 제목 및 검색 조건 작성
     */
    private int writeTitle(Sheet sheet, AdminFrequencySearchReq request,
                           AdminFrequencySearchWrapperRes data, int rowIndex, Workbook workbook) {
        CellStyle titleStyle = workbook.createCellStyle();
        Font titleFont = workbook.createFont();
        titleFont.setBold(true);
        titleFont.setFontHeightInPoints((short) 14);
        titleStyle.setFont(titleFont);

        // 제목
        Row titleRow = sheet.createRow(rowIndex++);
        Cell titleCell = titleRow.createCell(0);
        titleCell.setCellValue("다빈도 약품현황");
        titleCell.setCellStyle(titleStyle);
        sheet.addMergedRegion(new CellRangeAddress(rowIndex - 1, rowIndex - 1, 0, 6));

        // 메타 정보 (YYYYMMDD 형식을 YYYY-MM-DD로 변환하여 표시)
        String startDateFormatted = formatDate(request.getStartDate());
        String endDateFormatted = formatDate(request.getEndDate());
        Row metaRow = sheet.createRow(rowIndex++);
        metaRow.createCell(0).setCellValue(
                AdminExcelUtils.createMetaInfo(
                        data.getSchoolCount(),
                        data.getMaleStudentCount(),
                        data.getFemaleStudentCount(),
                        startDateFormatted,
                        endDateFormatted)
        );

        return rowIndex;
    }

    /**
     * 테이블 헤더 작성
     */
    private int writeTableHeader(Sheet sheet, CellStyle headerStyle, int rowIndex, AdminFrequencySearchReq request) {
        Row headerRow = sheet.createRow(rowIndex++);

        int colNum = 0;
        
        // 약품명 컬럼
        Cell drugNameCell = headerRow.createCell(colNum++);
        drugNameCell.setCellValue("약품명");
        drugNameCell.setCellStyle(headerStyle);
        
        // 성별 컬럼 (useGender가 true일 때만 표시)
        if (request.getUseGender()) {
            Cell genderCell = headerRow.createCell(colNum++);
            genderCell.setCellValue("성별");
            genderCell.setCellStyle(headerStyle);
        }
        
        // 학교급별 컬럼들
        String[] schoolHeaders = {"유치원", "초등학교", "중학교", "고등학교", "계"};
        for (String header : schoolHeaders) {
            Cell cell = headerRow.createCell(colNum++);
            cell.setCellValue(header);
            cell.setCellStyle(headerStyle);
        }

        return rowIndex;
    }

    /**
     * 데이터 작성
     */
    private int writeData(Sheet sheet, List<AdminFrequencyMedicineDataRes> medicines,
                          CellStyle dataStyle, CellStyle mergedCellStyle, int rowIndex, AdminFrequencySearchReq request) {
        for (AdminFrequencyMedicineDataRes medicine : medicines) {
            String drugName = medicine.getDrugName();
            List<AdminFrequencyGenderDataRes> genderDataList = medicine.getData();

            for (int i = 0; i < genderDataList.size(); i++) {
                AdminFrequencyGenderDataRes genderData = genderDataList.get(i);
                Row row = sheet.createRow(rowIndex++);

                int colNum = 0;

                // 약품명은 첫 번째 행에만 표시
                if (i == 0) {
                    Cell drugCell = row.createCell(colNum++);
                    drugCell.setCellValue(drugName);
                    drugCell.setCellStyle(mergedCellStyle);

                    // 약품명 셀 병합 (rowspan)
                    if (genderDataList.size() > 1) {
                        sheet.addMergedRegion(new CellRangeAddress(
                                rowIndex - 1, rowIndex - 1 + genderDataList.size() - 1, 0, 0));
                    }
                } else {
                    row.createCell(colNum++).setCellStyle(mergedCellStyle);
                }

                // 성별 (useGender가 true일 때만 표시)
                if (request.getUseGender()) {
                    Cell genderCell = row.createCell(colNum++);
                    genderCell.setCellValue(AdminExcelUtils.getGenderDisplay(genderData.getGender()));
                    genderCell.setCellStyle(dataStyle);
                }

                // 학교급별 데이터
                createNumberCell(row, colNum++, genderData.getK(), dataStyle);
                createNumberCell(row, colNum++, genderData.getE(), dataStyle);
                createNumberCell(row, colNum++, genderData.getM(), dataStyle);
                createNumberCell(row, colNum++, genderData.getH(), dataStyle);
                createNumberCell(row, colNum++, genderData.getTotal(), dataStyle);
            }
        }

        return rowIndex;
    }

    /**
     * 합계 작성
     */
    private int writeSummary(Sheet sheet, List<AdminFrequencyGenderDataRes> summary,
                             CellStyle headerStyle, CellStyle dataStyle, int rowIndex, AdminFrequencySearchReq request) {
        
        if (request.getUseGender()) {
            // 성별 사용 시: 각 성별별로 행을 만들되, "합계" 라벨은 병합
            int summaryStartRow = rowIndex;
            
            for (int i = 0; i < summary.size(); i++) {
                AdminFrequencyGenderDataRes summaryData = summary.get(i);
                Row row = sheet.createRow(rowIndex++);
                int colNum = 0;

                // 합계 라벨은 첫 번째 행에만 표시
                if (i == 0) {
                    Cell labelCell = row.createCell(colNum++);
                    labelCell.setCellValue("합계");
                    labelCell.setCellStyle(headerStyle);
                } else {
                    // 나머지 행은 빈 셀로 생성
                    row.createCell(colNum++).setCellStyle(headerStyle);
                }

                // 성별
                Cell genderCell = row.createCell(colNum++);
                genderCell.setCellValue(AdminExcelUtils.getGenderDisplay(summaryData.getGender()));
                genderCell.setCellStyle(headerStyle);

                // 학교급별 데이터
                createNumberCell(row, colNum++, summaryData.getK(), headerStyle);
                createNumberCell(row, colNum++, summaryData.getE(), headerStyle);
                createNumberCell(row, colNum++, summaryData.getM(), headerStyle);
                createNumberCell(row, colNum++, summaryData.getH(), headerStyle);
                createNumberCell(row, colNum++, summaryData.getTotal(), headerStyle);
            }
            
            // "합계" 라벨 셀 병합 (여러 행이 있을 때만)
            if (summary.size() > 1) {
                sheet.addMergedRegion(new CellRangeAddress(summaryStartRow, rowIndex - 1, 0, 0));
            }
            
        } else {
            // 성별 미사용 시: 전체 합계만 하나의 행으로 표시
            // summary에서 전체 합계 데이터 찾기 (보통 마지막 항목이 전체 합계)
            AdminFrequencyGenderDataRes totalSummary = summary.stream()
                .filter(s -> "ALL".equals(s.getGender()) || s.getGender() == null)
                .findFirst()
                .orElse(summary.get(summary.size() - 1)); // 없으면 마지막 항목 사용
                
            Row row = sheet.createRow(rowIndex++);
            int colNum = 0;

            Cell labelCell = row.createCell(colNum++);
            labelCell.setCellValue("합계");
            labelCell.setCellStyle(headerStyle);

            // 학교급별 데이터
            createNumberCell(row, colNum++, totalSummary.getK(), headerStyle);
            createNumberCell(row, colNum++, totalSummary.getE(), headerStyle);
            createNumberCell(row, colNum++, totalSummary.getM(), headerStyle);
            createNumberCell(row, colNum++, totalSummary.getH(), headerStyle);
            createNumberCell(row, colNum++, totalSummary.getTotal(), headerStyle);
        }

        return rowIndex;
    }

    /**
     * 숫자 셀 생성
     */
    private void createNumberCell(Row row, int columnIndex, Integer value, CellStyle style) {
        Cell cell = row.createCell(columnIndex);
        if (value != null) {
            cell.setCellValue(value);
        } else {
            cell.setCellValue(0);
        }
        cell.setCellStyle(style);
    }

    /**
     * YYYYMMDD 형식을 YYYY-MM-DD로 변환
     *
     * @param dateStr YYYYMMDD 형식 문자열
     * @return YYYY-MM-DD 형식 문자열
     */
    private String formatDate(String dateStr) {
        if (dateStr == null || dateStr.length() != 8) {
            return dateStr;
        }
        return dateStr.substring(0, 4) + "-" + dateStr.substring(4, 6) + "-" + dateStr.substring(6, 8);
    }
}
