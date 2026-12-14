package com.ctl.progress.comparison.verifier;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.domain.ComparisonRow;
import com.ctl.progress.comparison.domain.InvDrMaterialLineComparison;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("InvDrOriginDataVerifier")
class InvDrOriginDataVerifierTest {

    private final InvDrOriginDataVerifier verifier = new InvDrOriginDataVerifier(new FieldEquivalencePolicy());

    @Test
    @DisplayName("invoiceNo + ITEM No(lineNo) 기준으로 동일 라인·총액이 일치하면 matched=true")
    void verify_matchesWhenInvAndDrAlign() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder()
                        .invoiceNo("INV-001")
                        .billOfLandingNumber("BL-001")
                        .build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder()
                                .invoiceNo("INV-001")
                                .lineNo("10")
                                .materialNo("MAT-001")
                                .quantity("10")
                                .uom("EA")
                                .unitPrice("100")
                                .coo("KR")
                                .invoiceTotal("1000")
                                .build()
                ))
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("INV-001")
                                .lineNo("10")
                                .materialNo("MAT-001")
                                .qty(10)
                                .uom("EA")
                                .unitPrice(new BigDecimal("100"))
                                .extendedPrice(new BigDecimal("1000"))
                                .coo("KR")
                                .build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(findHeaderRow(outcome.headerItems(), "delivery_match").isMatched()).isTrue();
        assertThat(findHeaderRow(outcome.headerItems(), "invoice_total").isMatched()).isTrue();
        assertThat(findMaterialRow(outcome.materialLines(), 0, "material_no").isMatched()).isTrue();
    }

    @Test
    @DisplayName("동일 material_no라도 lineNo가 다르면 각각의 DR 라인과 비교한다")
    void verify_matchesByLineNoWhenSameMaterialExistsOnMultipleLines() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder()
                        .invoiceNo("INV-001")
                        .billOfLandingNumber("BL-001")
                        .build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder()
                                .invoiceNo("INV-001")
                                .lineNo("10")
                                .materialNo("MAT-001")
                                .quantity("10")
                                .uom("EA")
                                .unitPrice("100")
                                .extendedPrice("1000")
                                .invoiceTotal("1500")
                                .build(),
                        InvoiceOcr.builder()
                                .invoiceNo("INV-001")
                                .lineNo("20")
                                .materialNo("MAT-001")
                                .quantity("5")
                                .uom("EA")
                                .unitPrice("100")
                                .extendedPrice("500")
                                .invoiceTotal("1500")
                                .build()
                ))
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("INV-001")
                                .lineNo("10")
                                .materialNo("MAT-001")
                                .qty(10)
                                .extendedPrice(new BigDecimal("1000"))
                                .build(),
                        DailyReportData.builder()
                                .deliveryNo("INV-001")
                                .lineNo("20")
                                .materialNo("MAT-001")
                                .qty(5)
                                .extendedPrice(new BigDecimal("500"))
                                .build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(outcome.materialLines()).hasSize(2);
        assertThat(findMaterialRow(outcome.materialLines(), 0, "quantity").isMatched()).isTrue();
        assertThat(findMaterialRow(outcome.materialLines(), 0, "quantity").getLeftValue()).isEqualTo("10");
        assertThat(findMaterialRow(outcome.materialLines(), 1, "quantity").isMatched()).isTrue();
        assertThat(findMaterialRow(outcome.materialLines(), 1, "quantity").getLeftValue()).isEqualTo("5");
        assertThat(findHeaderRow(outcome.headerItems(), "invoice_total").isMatched()).isTrue();
    }

    @Test
    @DisplayName("lineNo가 맞지 않으면 DR 라인을 찾지 못해 unmatched 처리한다")
    void verify_unmatchedWhenLineNoDoesNotExistInDr() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder()
                        .invoiceNo("INV-001")
                        .billOfLandingNumber("BL-001")
                        .build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder()
                                .invoiceNo("INV-001")
                                .lineNo("30")
                                .materialNo("MAT-001")
                                .quantity("10")
                                .build()
                ))
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("INV-001")
                                .lineNo("10")
                                .materialNo("MAT-001")
                                .qty(10)
                                .build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(findMaterialRow(outcome.materialLines(), 0, "quantity").isMatched()).isFalse();
        assertThat(findMaterialRow(outcome.materialLines(), 0, "quantity").getRightValue()).isNull();
    }

    @Test
    @DisplayName("lineNo 숫자 형식(10 vs 10.0)도 동일 라인으로 매칭한다")
    void verify_matchesWhenLineNoNumericFormatDiffers() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder().invoiceNo("815896472").build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder()
                                .invoiceNo("815896472")
                                .lineNo("10")
                                .materialNo("21-042023-08")
                                .quantity("1")
                                .build()
                ))
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("815896472")
                                .lineNo("10.0")
                                .materialNo("21-042023-08")
                                .qty(1)
                                .build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        ComparisonRow materialNoRow = findMaterialRow(outcome.materialLines(), 0, "material_no");
        assertThat(materialNoRow.getRightValue()).isEqualTo("21-042023-08");
        assertThat(materialNoRow.isMatched()).isTrue();
    }

    @Test
    @DisplayName("lineNo가 같으면 materialNo가 달라도 DR 라인 필드를 매핑한다")
    void verify_mapsByLineNoEvenWhenMaterialDiffers() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder()
                        .invoiceNo("INV-001")
                        .billOfLandingNumber("BL-001")
                        .build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder()
                                .invoiceNo("INV-001")
                                .lineNo("100")
                                .materialNo("878-213879-001")
                                .quantity("1")
                                .uom("EA")
                                .unitPrice("1805.93")
                                .coo("MX")
                                .build()
                ))
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("INV-001")
                                .lineNo("100")
                                .materialNo("678-213879-001")
                                .qty(2)
                                .uom("PC")
                                .unitPrice(new BigDecimal("100.00"))
                                .extendedPrice(new BigDecimal("200.00"))
                                .coo("US")
                                .build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        ComparisonRow materialNoRow = findMaterialRow(outcome.materialLines(), 0, "material_no");
        assertThat(materialNoRow.getRightValue()).isEqualTo("678-213879-001");
        assertThat(materialNoRow.isMatched()).isFalse();

        ComparisonRow quantityRow = findMaterialRow(outcome.materialLines(), 0, "quantity");
        assertThat(quantityRow.getRightValue()).isEqualTo("2");
        assertThat(quantityRow.isMatched()).isFalse();

        ComparisonRow uomRow = findMaterialRow(outcome.materialLines(), 0, "uom");
        assertThat(uomRow.getRightValue()).isEqualTo("PC");
        assertThat(uomRow.isMatched()).isFalse();
    }

    private ComparisonRow findHeaderRow(List<ComparisonRow> rows, String fieldKey) {
        return rows.stream()
                .filter(row -> fieldKey.equals(row.getFieldKey()))
                .findFirst()
                .orElseThrow();
    }

    private ComparisonRow findMaterialRow(
            List<InvDrMaterialLineComparison> materialLines,
            int lineIndex,
            String fieldKey
    ) {
        return materialLines.get(lineIndex).items().stream()
                .filter(row -> fieldKey.equals(row.getFieldKey()))
                .findFirst()
                .orElseThrow();
    }
}
