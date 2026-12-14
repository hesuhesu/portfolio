package com.ctl.approval.service;

import com.ctl.approval.dto.FinalResultExcelRow;
import com.ctl.approval.dto.res.ApprovalDocumentDetailRow;
import com.ctl.approval.mapper.FinalResultMapper;
import com.ctl.approval.support.FinalResultExcelColumns;
import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.FinalResult;
import com.ctl.common.entity.PartMaster;
import com.ctl.common.entity.ProgressStatus;
import com.ctl.common.excel.ExcelExportRequest;
import com.ctl.common.excel.ExcelExporter;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.storage.FileStorageService;
import com.ctl.common.storage.FileStorageService.StoredFile;
import com.ctl.company.dto.res.PartMasterColumnRes;
import com.ctl.company.dto.res.PartMasterRowValueRes;
import com.ctl.company.mapper.CompanyPartMasterMapper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

/**
 * 최종 결과지 엑셀 생성·저장·DB 등록.
 * - 승인 완료 시
 * - 룰 검증 결과 D0(AUTO) 시
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class FinalResultExcelService {

    private static final BigDecimal ONE_POINT_SEVENTY_FIVE = new BigDecimal("1.75");

    private final FinalResultMapper finalResultMapper;
    private final CompanyPartMasterMapper companyPartMasterMapper;
    private final ExcelExporter excelExporter;
    private final FileStorageService fileStorageService;

    public void createAndStore(ApprovalDocumentDetailRow document, Long actorMemberId) {
        if (document == null || document.getId() == null) {
            return;
        }
        createAndStore(
                document.getId(),
                document.getInvoiceNo(),
                document.getBillOfLandingNumber(),
                document.getCompanyId(),
                document.getApproverId(),
                document.getUploaderId(),
                actorMemberId
        );
    }

    public void createAndStore(ProgressStatus progressStatus, Long actorMemberId) {
        if (progressStatus == null || progressStatus.getId() == null) {
            return;
        }
        createAndStore(
                progressStatus.getId(),
                progressStatus.getInvoiceNo(),
                progressStatus.getBillOfLandingNumber(),
                progressStatus.getCompanyId(),
                progressStatus.getApproverId(),
                progressStatus.getUploaderId(),
                actorMemberId
        );
    }

    private void createAndStore(
            Long progressStatusId,
            String invoiceNo,
            String billOfLandingNumber,
            Long companyId,
            Long approverId,
            Long uploaderId,
            Long actorMemberId
    ) {
        List<DailyReportData> dailyReports = StringUtils.hasText(invoiceNo)
                ? finalResultMapper.findDailyReportByDeliveryNo(invoiceNo)
                : List.of();

        List<PartMasterColumnRes> partMasterColumns = List.of();
        Map<String, PartMasterMatchedRow> partMasterByPartNumber = Map.of();

        if (companyId != null) {
            PartMaster partMaster = companyPartMasterMapper.findPartMasterByCompanyId(companyId)
                    .orElse(null);
            if (partMaster != null) {
                partMasterColumns = companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());
                partMasterByPartNumber = loadPartMasterByPartNumber(partMaster.getId(), dailyReports);
            }
        }

        List<FinalResultExcelRow> rows = buildRows(dailyReports, partMasterByPartNumber);
        String fileName = resolveFileName(billOfLandingNumber);
        byte[] excelBytes = excelExporter.export(
                ExcelExportRequest.<FinalResultExcelRow>builder()
                        .sheetName(FinalResultExcelColumns.SHEET_NAME)
                        .fileName(fileName)
                        .columns(FinalResultExcelColumns.columns(partMasterColumns))
                        .rows(rows)
                        .build()
        );

        String relativeDir = FinalResultExcelColumns.STORAGE_FOLDER
                + "/" + progressStatusId
                + "/" + pathCompanyId(companyId)
                + "/" + requirePathId(resolvePathMemberId(approverId, uploaderId, actorMemberId), "memberId")
                + "/" + UUID.randomUUID();

        StoredFile storedFile = fileStorageService.storeBytesAtRelativeDir(
                excelBytes,
                fileName,
                relativeDir,
                fileName
        );

        finalResultMapper.markDeletedByProgressStatusId(progressStatusId);

        FinalResult finalResult = FinalResult.builder()
                .progressStatus(progressStatusId)
                .url(storedFile.getFileUrl())
                .isDelete(false)
                .build();
        finalResultMapper.insert(finalResult);

        log.info("최종 결과지 저장 완료 - progressStatusId={}, finalResultId={}, url={}",
                progressStatusId, finalResult.getId(), storedFile.getFileUrl());
    }

    private Map<String, PartMasterMatchedRow> loadPartMasterByPartNumber(
            Long partMasterId,
            List<DailyReportData> dailyReports
    ) {
        List<String> partNumbers = dailyReports.stream()
                .map(DailyReportData::getMaterialNo)
                .filter(StringUtils::hasText)
                .distinct()
                .toList();
        if (partNumbers.isEmpty()) {
            return Map.of();
        }

        List<Long> rowIds = finalResultMapper.findPartMasterRowIdsByPartNumbers(
                partMasterId,
                FinalResultExcelColumns.PART_NUMBER_LABEL,
                partNumbers
        );
        if (rowIds.isEmpty()) {
            return Map.of();
        }

        List<PartMasterRowValueRes> values = finalResultMapper.findRowValueResByRowIds(rowIds);
        Map<Long, Map<String, String>> valuesByRowId = new HashMap<>();
        for (PartMasterRowValueRes value : values) {
            if (value.getPartMasterRowId() == null || value.getLabel() == null) {
                continue;
            }
            valuesByRowId
                    .computeIfAbsent(value.getPartMasterRowId(), ignored -> new LinkedHashMap<>())
                    .put(value.getLabel(), value.getValue());
        }

        Map<String, PartMasterMatchedRow> result = new HashMap<>();
        for (Map<String, String> rowValues : valuesByRowId.values()) {
            String partNumber = rowValues.get(FinalResultExcelColumns.PART_NUMBER_LABEL);
            if (!StringUtils.hasText(partNumber) || result.containsKey(partNumber)) {
                continue;
            }

            String hsk = rowValues.get(FinalResultExcelColumns.HS_CODE_LABEL);
            Map<String, String> exportValues = new LinkedHashMap<>();
            for (Map.Entry<String, String> entry : rowValues.entrySet()) {
                if (FinalResultExcelColumns.isExcludedPartMasterLabel(entry.getKey())) {
                    continue;
                }
                exportValues.put(entry.getKey(), entry.getValue());
            }
            result.put(partNumber, new PartMasterMatchedRow(hsk, exportValues));
        }
        return result;
    }

    private List<FinalResultExcelRow> buildRows(
            List<DailyReportData> dailyReports,
            Map<String, PartMasterMatchedRow> partMasterByPartNumber
    ) {
        List<FinalResultExcelRow> rows = new ArrayList<>();
        for (DailyReportData daily : dailyReports) {
            PartMasterMatchedRow matched = null;
            if (StringUtils.hasText(daily.getMaterialNo())) {
                matched = partMasterByPartNumber.get(daily.getMaterialNo());
            }

            String hsk = matched != null ? matched.hsk() : null;
            String sixHsk = left6(hsk);
            String sixHts = left6(daily.getHts2000());
            String shippingPlntStdCost = formatDecimal2(daily.getShippingPlntStdCost());
            String onePointSeventyFive = multiplyByOnePointSeventyFive(daily.getShippingPlntStdCost());
            String unitPrice = formatDecimal2(daily.getUnitPrice());

            rows.add(FinalResultExcelRow.builder()
                    .trackNumber(daily.getTrackNumber())
                    .lineNo(daily.getLineNo())
                    .materialNo(daily.getMaterialNo())
                    .description(daily.getDescription())
                    .deliveryNo(daily.getDeliveryNo())
                    .qty(daily.getQty() != null ? String.valueOf(daily.getQty()) : null)
                    .uom(daily.getUom())
                    .unitPrice(unitPrice)
                    .extendedPrice(formatDecimal2(daily.getExtendedPrice()))
                    .coo(daily.getCoo())
                    .shippingPlntStdCost(shippingPlntStdCost)
                    .hts2000(daily.getHts2000())
                    .incoTerm(daily.getIncoTerm())
                    .orderNo(formatOrderNo(daily.getOrderNo()))
                    .dnLineNo(formatDnLineNo(daily.getDeliveryNo(), daily.getLineNo()))
                    .shipCntry(daily.getShipCntry())
                    .sixHsk(sixHsk)
                    .sixHts(sixHts)
                    .tf(equalsNumeric(onePointSeventyFive, unitPrice) ? "TRUE" : "FALSE")
                    .hsTf(equalsText(sixHsk, sixHts) ? "TRUE" : "FALSE")
                    .hsk(hsk)
                    .partMasterValues(matched != null ? matched.values() : Map.of())
                    .build());
        }
        return rows;
    }

    private static String left6(String value) {
        if (!StringUtils.hasText(value)) {
            return "";
        }
        String trimmed = value.trim();
        return trimmed.length() <= 6 ? trimmed : trimmed.substring(0, 6);
    }

    private static String formatDecimal2(BigDecimal value) {
        if (value == null) {
            return null;
        }
        return value.setScale(2, RoundingMode.HALF_UP).toPlainString();
    }

    private static String multiplyByOnePointSeventyFive(BigDecimal shippingPlntStdCost) {
        if (shippingPlntStdCost == null) {
            return null;
        }
        return formatDecimal2(shippingPlntStdCost.multiply(ONE_POINT_SEVENTY_FIVE));
    }

    private static boolean equalsNumeric(String left, String right) {
        if (!StringUtils.hasText(left) || !StringUtils.hasText(right)) {
            return false;
        }
        try {
            BigDecimal leftDecimal = new BigDecimal(left.trim().replace(",", ""));
            BigDecimal rightDecimal = new BigDecimal(right.trim().replace(",", ""));
            return leftDecimal.compareTo(rightDecimal) == 0;
        } catch (NumberFormatException ex) {
            return false;
        }
    }

    private static boolean equalsText(String left, String right) {
        if (!StringUtils.hasText(left) || !StringUtils.hasText(right)) {
            return false;
        }
        return left.equals(right);
    }

    private static String formatOrderNo(String orderNo) {
        if (!StringUtils.hasText(orderNo)) {
            return "";
        }
        return FinalResultExcelColumns.ORDER_NO_PREFIX + orderNo;
    }

    private static String formatDnLineNo(String deliveryNo, String lineNo) {
        String left = deliveryNo != null ? deliveryNo : "";
        String right = lineNo != null ? lineNo : "";
        if (left.isEmpty() && right.isEmpty()) {
            return "";
        }
        return left + "_" + right;
    }

    private static String resolveFileName(String billOfLandingNumber) {
        String base = StringUtils.hasText(billOfLandingNumber) ? billOfLandingNumber.trim() : "";
        return base + ".xlsx";
    }

    /** 저장 경로용 companyId — null/비정상이면 0 */
    private static long pathCompanyId(Long companyId) {
        return companyId != null && companyId > 0 ? companyId : 0L;
    }

    private static Long requirePathId(Long value, String fieldName) {
        if (value == null || value <= 0) {
            throw new CommonExceptions(INVALID_PARAMETER, " [최종 결과지 저장 경로 " + fieldName + "]");
        }
        return value;
    }

    private static Long resolvePathMemberId(Long approverId, Long uploaderId, Long actorMemberId) {
        if (approverId != null && approverId > 0) {
            return approverId;
        }
        if (uploaderId != null && uploaderId > 0) {
            return uploaderId;
        }
        return actorMemberId;
    }

    private record PartMasterMatchedRow(String hsk, Map<String, String> values) {
    }
}
