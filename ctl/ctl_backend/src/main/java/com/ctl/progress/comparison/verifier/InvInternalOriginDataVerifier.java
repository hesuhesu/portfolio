package com.ctl.progress.comparison.verifier;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.domain.InvInternalComparison;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.support.OriginDataComparisonType;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** INV 내부 검증 — 라인 합계 vs Invoice Total */
@Component
@RequiredArgsConstructor
public class InvInternalOriginDataVerifier implements OriginDataVerifier {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    @Override
    public OriginDataComparisonType supports() {
        return OriginDataComparisonType.INV_INTERNAL;
    }

    @Override
    public OriginDataComparisonOutcome verify(OriginDataSources sources) {
        List<String> lineParts = new ArrayList<>();
        BigDecimal lineSum = BigDecimal.ZERO;
        int lineIndex = 1;

        for (InvoiceOcr invoiceLine : sources.invoiceLines()) {
            BigDecimal lineAmount = calculateLineAmount(invoiceLine);
            if (lineAmount != null) {
                lineSum = lineSum.add(lineAmount);
                lineParts.add("Line " + lineIndex + ": $" + fieldEquivalencePolicy.formatDecimal(lineAmount));
            }
            lineIndex++;
        }

        BigDecimal invoiceTotal = fieldEquivalencePolicy.parseDecimal(sources.representativeInvoiceTotal());
        boolean matched = invoiceTotal != null && lineSum.compareTo(invoiceTotal) == 0;

        String detailText = lineParts.isEmpty()
                ? null
                : String.join(" + ", lineParts) + " = $"
                        + fieldEquivalencePolicy.formatDecimal(matched ? invoiceTotal : lineSum);

        InvInternalComparison summary = InvInternalComparison.builder()
                .matched(matched)
                .title("각 라인 금액 합 = Invoice Total")
                .detailText(detailText)
                .lineSum(lineSum)
                .invoiceTotal(invoiceTotal)
                .build();

        return OriginDataComparisonOutcome.builder().summary(summary).build();
    }

    private BigDecimal calculateLineAmount(InvoiceOcr invoiceLine) {
        BigDecimal quantity = fieldEquivalencePolicy.parseDecimal(invoiceLine.getQuantity());
        BigDecimal unitPrice = fieldEquivalencePolicy.parseDecimal(invoiceLine.getUnitPrice());
        if (quantity == null || unitPrice == null) {
            return null;
        }
        return quantity.multiply(unitPrice);
    }
}
