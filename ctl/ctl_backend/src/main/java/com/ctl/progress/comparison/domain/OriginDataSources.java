package com.ctl.progress.comparison.domain;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PackingListOcr;
import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 원본 비교에 필요한 소스 테이블 읽기 전용 묶음 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OriginDataSources {

    private ProgressCase progressCase;
    private List<InvoiceOcr> invoiceLines;
    private BillOfLandingOcr billOfLanding;
    private List<PackingListOcr> packingLists;
    private List<DailyReportData> dailyReportLines;

    public List<InvoiceOcr> invoiceLines() {
        return invoiceLines != null ? invoiceLines : Collections.emptyList();
    }

    public List<PackingListOcr> packingLists() {
        return packingLists != null ? packingLists : Collections.emptyList();
    }

    public List<DailyReportData> dailyReportLines() {
        return dailyReportLines != null ? dailyReportLines : Collections.emptyList();
    }

    /**
     * Material No 및 수량/단가/COO 등 비교용.
     * INV (invoiceNo, ITEM No/lineNo) ↔ DR (deliveryNo, lineNo)
     */
    public Optional<DailyReportData> findDailyReportLine(String invoiceNo, String itemNo) {
        if (isBlank(invoiceNo) || isBlank(itemNo)) {
            return Optional.empty();
        }
        String normalizedInvoiceNo = invoiceNo.trim();
        String normalizedItemNo = normalizeLineNo(itemNo);
        if (normalizedItemNo == null) {
            return Optional.empty();
        }
        return dailyReportLines().stream()
                .filter(line -> normalizedInvoiceNo.equalsIgnoreCase(trimToEmpty(line.getDeliveryNo())))
                .filter(line -> equivalentLineNo(normalizedItemNo, line.getLineNo()))
                .findFirst();
    }

    /**
     * 수량/단가/COO 등 비교용.
     * INV (invoiceNo, ITEM No, materialNo) ↔ DR (deliveryNo, lineNo, materialNo)
     */
    public Optional<DailyReportData> findDailyReportLine(
            String invoiceNo,
            String itemNo,
            String materialNo
    ) {
        if (isBlank(invoiceNo) || isBlank(itemNo) || isBlank(materialNo)) {
            return Optional.empty();
        }
        String normalizedInvoiceNo = invoiceNo.trim();
        String normalizedItemNo = normalizeLineNo(itemNo);
        String normalizedMaterialNo = materialNo.trim();
        if (normalizedItemNo == null) {
            return Optional.empty();
        }
        return dailyReportLines().stream()
                .filter(line -> normalizedInvoiceNo.equalsIgnoreCase(trimToEmpty(line.getDeliveryNo())))
                .filter(line -> equivalentLineNo(normalizedItemNo, line.getLineNo()))
                .filter(line -> equivalentMaterialNo(normalizedMaterialNo, line.getMaterialNo()))
                .findFirst();
    }

    /** Invoice OCR 라인 기준 DR 조회 — Material No 비교용 (invoiceNo + ITEM No) */
    public Optional<DailyReportData> findDailyReportLine(InvoiceOcr invoiceLine) {
        if (invoiceLine == null) {
            return Optional.empty();
        }
        return findDailyReportLine(resolveInvoiceNo(invoiceLine), invoiceLine.getLineNo());
    }

    /** Invoice OCR 라인 기준 DR 조회 — 기타 필드용 (invoiceNo + ITEM No + materialNo) */
    public Optional<DailyReportData> findDailyReportLineByMaterial(InvoiceOcr invoiceLine) {
        if (invoiceLine == null) {
            return Optional.empty();
        }
        return findDailyReportLine(
                resolveInvoiceNo(invoiceLine),
                invoiceLine.getLineNo(),
                invoiceLine.getMaterialNo()
        );
    }

    private String resolveInvoiceNo(InvoiceOcr invoiceLine) {
        if (!isBlank(invoiceLine.getInvoiceNo())) {
            return invoiceLine.getInvoiceNo().trim();
        }
        if (progressCase != null && !isBlank(progressCase.getInvoiceNo())) {
            return progressCase.getInvoiceNo().trim();
        }
        return null;
    }

    /** DR extended_price 합계 */
    public BigDecimal sumDailyReportExtendedPrice() {
        return dailyReportLines().stream()
                .map(DailyReportData::getExtendedPrice)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    /** P/L pieces 합산 (여러 장) */
    public BigDecimal sumPackingListPieces() {
        BigDecimal sum = BigDecimal.ZERO;
        boolean hasValue = false;
        for (PackingListOcr packingList : packingLists()) {
            BigDecimal pieces = parsePieces(packingList.getPieces());
            if (pieces != null) {
                sum = sum.add(pieces);
                hasValue = true;
            }
        }
        return hasValue ? sum : null;
    }

    /** 대표 delivery_no (첫 DR 라인) */
    public String representativeDeliveryNo() {
        return dailyReportLines().stream()
                .map(DailyReportData::getDeliveryNo)
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .findFirst()
                .orElse(null);
    }

    /** 대표 invoice_total (첫 INV 라인) */
    public String representativeInvoiceTotal() {
        return invoiceLines().stream()
                .map(InvoiceOcr::getInvoiceTotal)
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .findFirst()
                .orElse(null);
    }

    private static BigDecimal parsePieces(String pieces) {
        if (pieces == null || pieces.isBlank()) {
            return null;
        }
        try {
            return new BigDecimal(pieces.trim().replace(",", ""));
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private static boolean equivalentLineNo(String left, String right) {
        String normalizedLeft = normalizeLineNo(left);
        String normalizedRight = normalizeLineNo(right);
        if (normalizedLeft == null || normalizedRight == null) {
            return false;
        }
        return normalizedLeft.equalsIgnoreCase(normalizedRight);
    }

    private static boolean equivalentMaterialNo(String left, String right) {
        if (isBlank(left) || isBlank(right)) {
            return false;
        }
        return left.trim().equalsIgnoreCase(right.trim());
    }

    /** Line No. 비교용 — "10", "10.0", "010"(숫자) 등 동일 값 정규화 */
    static String normalizeLineNo(String value) {
        if (isBlank(value)) {
            return null;
        }
        String trimmed = value.trim();
        try {
            return new BigDecimal(trimmed.replace(",", ""))
                    .stripTrailingZeros()
                    .toPlainString();
        } catch (NumberFormatException ex) {
            return trimmed;
        }
    }
}
