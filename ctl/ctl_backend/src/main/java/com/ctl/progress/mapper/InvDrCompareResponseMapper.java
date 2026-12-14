package com.ctl.progress.mapper;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.res.InvDrCompareRes;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
@RequiredArgsConstructor
public class InvDrCompareResponseMapper {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public InvDrCompareRes toRes(String invoiceNo, List<InvoiceOcr> invoices, List<DailyReportData> dailyReports) {
        List<InvDrCompareRes.LineCompareItem> lines = invoices.stream()
                .map(invoiceLine -> mapLineComparison(invoiceNo, invoiceLine, dailyReports))
                .toList();

        InvDrCompareRes.NumericCompare invoiceTotal = buildInvoiceTotalCompare(invoices, dailyReports);
        boolean lineAllMatched = lines.stream()
                .allMatch(item ->
                        item.isLineMatched()
                                && item.getMaterialNoCompare().isExactMatched()
                                && item.isFieldLineMatched()
                                && item.getQuantity().isExactMatched()
                                && item.getQuantityUnit().isExactMatched()
                                && item.getOrigin().isExactMatched()
                                && item.getUnitPrice().isExactMatched()
                                && item.getExtendedPrice().isExactMatched()
                );

        boolean fullyMatched = !invoices.isEmpty()
                && lineAllMatched
                && invoiceTotal != null
                && invoiceTotal.isExactMatched();

        return InvDrCompareRes.builder()
                .invoiceNo(invoiceNo)
                .fullyMatched(fullyMatched)
                .invoiceLineCount(invoices.size())
                .dailyReportLineCount(dailyReports.size())
                .lines(lines)
                .invoiceTotal(invoiceTotal)
                .build();
    }

    private InvDrCompareRes.LineCompareItem mapLineComparison(
            String invoiceNo,
            InvoiceOcr invoiceLine,
            List<DailyReportData> dailyReports
    ) {
        // Material No: (invoiceNo, ITEM No) ↔ (deliveryNo, lineNo)
        DailyReportData matchedByLine = findMatchedDailyReportByLine(
                invoiceNo, invoiceLine.getLineNo(), dailyReports
        );
        // 나머지 필드: (invoiceNo, ITEM No, materialNo) ↔ (deliveryNo, lineNo, materialNo)
        DailyReportData matchedByLineAndMaterial = findMatchedDailyReportByLineAndMaterial(
                invoiceNo, invoiceLine.getLineNo(), invoiceLine.getMaterialNo(), dailyReports
        );

        String drQty = matchedByLineAndMaterial != null && matchedByLineAndMaterial.getQty() != null
                ? String.valueOf(matchedByLineAndMaterial.getQty())
                : null;
        String drUnitPrice = matchedByLineAndMaterial != null
                ? fieldEquivalencePolicy.formatDecimal(matchedByLineAndMaterial.getUnitPrice())
                : null;
        String drExtendedPrice = matchedByLineAndMaterial != null
                ? fieldEquivalencePolicy.formatDecimal(matchedByLineAndMaterial.getExtendedPrice())
                : null;

        return InvDrCompareRes.LineCompareItem.builder()
                .lineNo(invoiceLine.getLineNo())
                .materialNo(invoiceLine.getMaterialNo())
                .matchedDrMaterialNo(matchedByLine != null ? matchedByLine.getMaterialNo() : null)
                .matchedDrLineNo(matchedByLine != null ? matchedByLine.getLineNo() : null)
                .lineMatched(matchedByLine != null)
                .fieldLineMatched(matchedByLineAndMaterial != null)
                .materialNoCompare(buildTextCompare(
                        invoiceLine.getMaterialNo(),
                        matchedByLine != null ? matchedByLine.getMaterialNo() : null
                ))
                .quantity(buildNumericCompare(invoiceLine.getQuantity(), drQty))
                .quantityUnit(buildTextCompare(
                        invoiceLine.getUom(),
                        matchedByLineAndMaterial != null ? matchedByLineAndMaterial.getUom() : null
                ))
                .origin(buildTextCompare(
                        invoiceLine.getCoo(),
                        matchedByLineAndMaterial != null ? matchedByLineAndMaterial.getCoo() : null
                ))
                .unitPrice(buildNumericCompare(invoiceLine.getUnitPrice(), drUnitPrice))
                .extendedPrice(buildNumericCompare(resolveInvoiceExtendedPrice(invoiceLine), drExtendedPrice))
                .build();
    }

    private InvDrCompareRes.NumericCompare buildInvoiceTotalCompare(
            List<InvoiceOcr> invoices,
            List<DailyReportData> dailyReports
    ) {
        String invoiceTotal = invoices.stream()
                .map(InvoiceOcr::getInvoiceTotal)
                .filter(StringUtils::hasText)
                .map(String::trim)
                .findFirst()
                .orElse(null);

        BigDecimal drTotal = dailyReports.stream()
                .map(DailyReportData::getExtendedPrice)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        String drTotalText = dailyReports.isEmpty() ? null : fieldEquivalencePolicy.formatDecimal(drTotal);
        return buildNumericCompare(invoiceTotal, drTotalText);
    }

    /** Material No 비교용 — INV (invoiceNo, ITEM No) ↔ DR (deliveryNo, lineNo) */
    private DailyReportData findMatchedDailyReportByLine(
            String invoiceNo,
            String invoiceItemNo,
            List<DailyReportData> dailyReports
    ) {
        String normalizedItemNo = normalizeLineNo(invoiceItemNo);
        if (!StringUtils.hasText(invoiceNo) || !StringUtils.hasText(normalizedItemNo)) {
            return null;
        }

        return dailyReports.stream()
                .filter(row -> invoiceNo.equalsIgnoreCase(trimToEmpty(row.getDeliveryNo())))
                .filter(row -> normalizedItemNo.equalsIgnoreCase(normalizeLineNo(row.getLineNo())))
                .findFirst()
                .orElse(null);
    }

    /** 수량/단가/COO 등 — INV (invoiceNo, ITEM No, materialNo) ↔ DR (deliveryNo, lineNo, materialNo) */
    private DailyReportData findMatchedDailyReportByLineAndMaterial(
            String invoiceNo,
            String invoiceItemNo,
            String materialNo,
            List<DailyReportData> dailyReports
    ) {
        String normalizedItemNo = normalizeLineNo(invoiceItemNo);
        String normalizedMaterialNo = normalizeMaterialNo(materialNo);
        if (!StringUtils.hasText(invoiceNo)
                || !StringUtils.hasText(normalizedItemNo)
                || !StringUtils.hasText(normalizedMaterialNo)) {
            return null;
        }

        return dailyReports.stream()
                .filter(row -> invoiceNo.equalsIgnoreCase(trimToEmpty(row.getDeliveryNo())))
                .filter(row -> normalizedItemNo.equalsIgnoreCase(normalizeLineNo(row.getLineNo())))
                .filter(row -> normalizedMaterialNo.equalsIgnoreCase(normalizeMaterialNo(row.getMaterialNo())))
                .findFirst()
                .orElse(null);
    }

    private String resolveInvoiceExtendedPrice(InvoiceOcr invoiceLine) {
        if (StringUtils.hasText(invoiceLine.getExtendedPrice())) {
            return invoiceLine.getExtendedPrice().trim();
        }
        BigDecimal qty = fieldEquivalencePolicy.parseDecimal(invoiceLine.getQuantity());
        BigDecimal unitPrice = fieldEquivalencePolicy.parseDecimal(invoiceLine.getUnitPrice());
        if (qty == null || unitPrice == null) {
            return null;
        }
        return fieldEquivalencePolicy.formatDecimal(qty.multiply(unitPrice));
    }

    private InvDrCompareRes.NumericCompare buildNumericCompare(String invoiceValue, String drValue) {
        BigDecimal invoiceDecimal = fieldEquivalencePolicy.parseDecimal(invoiceValue);
        BigDecimal drDecimal = fieldEquivalencePolicy.parseDecimal(drValue);
        boolean exactMatched = invoiceDecimal != null && drDecimal != null && invoiceDecimal.compareTo(drDecimal) == 0;

        String diffAmount = null;
        String diffPercent = null;
        if (invoiceDecimal != null && drDecimal != null) {
            BigDecimal diff = invoiceDecimal.subtract(drDecimal).abs();
            diffAmount = fieldEquivalencePolicy.formatDecimal(diff);

            if (drDecimal.compareTo(BigDecimal.ZERO) != 0) {
                BigDecimal ratio = diff
                        .multiply(BigDecimal.valueOf(100))
                        .divide(drDecimal.abs(), 4, RoundingMode.HALF_UP);
                diffPercent = fieldEquivalencePolicy.formatDecimal(ratio);
            }
        }

        return InvDrCompareRes.NumericCompare.builder()
                .invoiceValue(invoiceValue)
                .dailyReportValue(drValue)
                .exactMatched(exactMatched)
                .differenceAmount(diffAmount)
                .differencePercent(diffPercent)
                .build();
    }

    private InvDrCompareRes.TextCompare buildTextCompare(String invoiceValue, String drValue) {
        return InvDrCompareRes.TextCompare.builder()
                .invoiceValue(invoiceValue)
                .dailyReportValue(drValue)
                .exactMatched(fieldEquivalencePolicy.equivalentText(invoiceValue, drValue))
                .build();
    }

    private static String normalizeLineNo(String value) {
        if (!StringUtils.hasText(value)) {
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

    private static String normalizeMaterialNo(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }
}
