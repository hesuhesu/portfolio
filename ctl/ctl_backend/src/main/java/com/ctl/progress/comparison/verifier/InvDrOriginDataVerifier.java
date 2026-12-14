package com.ctl.progress.comparison.verifier;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.domain.ComparisonRow;
import com.ctl.progress.comparison.domain.InvDrMaterialLineComparison;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.support.OriginDataComparisonType;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** INV ↔ Daily Report 검증 */
@Component
@RequiredArgsConstructor
public class InvDrOriginDataVerifier implements OriginDataVerifier {

    private static final String RIGHT_SOURCE_LABEL = "Daily Report";

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    @Override
    public OriginDataComparisonType supports() {
        return OriginDataComparisonType.INV_DR;
    }

    @Override
    public OriginDataComparisonOutcome verify(OriginDataSources sources) {
        List<ComparisonRow> headerItems = new ArrayList<>();
        headerItems.add(buildDeliveryMatchRow(sources));

        List<InvDrMaterialLineComparison> materialLines = new ArrayList<>();
        for (InvoiceOcr invoiceLine : sources.invoiceLines()) {
            materialLines.add(buildMaterialLineComparison(invoiceLine, sources));
        }

        headerItems.add(buildInvoiceTotalRow(sources));

        return OriginDataComparisonOutcome.builder()
                .headerItems(headerItems)
                .materialLines(materialLines)
                .build();
    }

    private InvDrMaterialLineComparison buildMaterialLineComparison(
            InvoiceOcr invoiceLine,
            OriginDataSources sources
    ) {
        // INV ↔ DR 라인 매핑은 lineNo 기준 (materialNo 일치 여부와 무관)
        Optional<DailyReportData> dailyByLine = sources.findDailyReportLine(invoiceLine);
        List<ComparisonRow> items = new ArrayList<>();
        items.add(buildLineRow("material_no", "Material No.", invoiceLine.getMaterialNo(),
                dailyByLine.map(DailyReportData::getMaterialNo).orElse(null), true));
        items.add(buildLineRow("quantity", "Qty", invoiceLine.getQuantity(),
                formatInteger(dailyByLine.map(DailyReportData::getQty).orElse(null)), false));
        items.add(buildLineRow("uom", "UOM", invoiceLine.getUom(),
                dailyByLine.map(DailyReportData::getUom).orElse(null), true));
        items.add(buildLineRow("unit_price", "Unit Price", invoiceLine.getUnitPrice(),
                formatDecimal(dailyByLine.map(DailyReportData::getUnitPrice).orElse(null)), false));
        items.add(buildLineRow("extended_price", "Extended Price",
                formatDecimal(calculateInvoiceLineExtendedPrice(invoiceLine)),
                formatDecimal(dailyByLine.map(DailyReportData::getExtendedPrice).orElse(null)), false));
        items.add(buildLineRow("coo", "COO", invoiceLine.getCoo(),
                dailyByLine.map(DailyReportData::getCoo).orElse(null), true));

        return InvDrMaterialLineComparison.builder()
                .lineNo(invoiceLine.getLineNo())
                .materialNo(invoiceLine.getMaterialNo())
                .items(items)
                .build();
    }

    private ComparisonRow buildDeliveryMatchRow(OriginDataSources sources) {
        String invoiceNo = sources.getProgressCase().getInvoiceNo();
        String deliveryNo = sources.representativeDeliveryNo();
        return ComparisonRow.builder()
                .fieldKey("delivery_match")
                .fieldLabel("Invoice No.")
                .matched(fieldEquivalencePolicy.equivalentText(invoiceNo, deliveryNo))
                .leftValue(invoiceNo)
                .rightValue(deliveryNo)
                .rightSourceLabel(RIGHT_SOURCE_LABEL)
                .build();
    }

    private ComparisonRow buildInvoiceTotalRow(OriginDataSources sources) {
        String invoiceTotal = sources.representativeInvoiceTotal();
        String drTotal = fieldEquivalencePolicy.formatDecimal(sources.sumDailyReportExtendedPrice());
        return ComparisonRow.builder()
                .fieldKey("invoice_total")
                .fieldLabel("Invoice Total")
                .matched(fieldEquivalencePolicy.equivalentNumeric(invoiceTotal, drTotal))
                .leftValue(invoiceTotal)
                .rightValue(drTotal)
                .rightSourceLabel(RIGHT_SOURCE_LABEL)
                .build();
    }

    private ComparisonRow buildLineRow(
            String fieldKey,
            String fieldLabel,
            String leftValue,
            String rightValue,
            boolean textMatch
    ) {
        boolean matched = textMatch
                ? fieldEquivalencePolicy.equivalentText(leftValue, rightValue)
                : fieldEquivalencePolicy.equivalentNumeric(leftValue, rightValue);
        return ComparisonRow.builder()
                .fieldKey(fieldKey)
                .fieldLabel(fieldLabel)
                .matched(matched)
                .leftValue(leftValue)
                .rightValue(rightValue)
                .rightSourceLabel(RIGHT_SOURCE_LABEL)
                .build();
    }

    private BigDecimal calculateInvoiceLineExtendedPrice(InvoiceOcr invoiceLine) {
        BigDecimal stored = fieldEquivalencePolicy.parseDecimal(invoiceLine.getExtendedPrice());
        if (stored != null) {
            return stored;
        }

        BigDecimal quantity = fieldEquivalencePolicy.parseDecimal(invoiceLine.getQuantity());
        BigDecimal unitPrice = fieldEquivalencePolicy.parseDecimal(invoiceLine.getUnitPrice());
        if (quantity == null || unitPrice == null) {
            return null;
        }
        return quantity.multiply(unitPrice);
    }

    private String formatDecimal(BigDecimal value) {
        return fieldEquivalencePolicy.formatDecimal(value);
    }

    private String formatInteger(Integer value) {
        return value == null ? null : String.valueOf(value);
    }
}

