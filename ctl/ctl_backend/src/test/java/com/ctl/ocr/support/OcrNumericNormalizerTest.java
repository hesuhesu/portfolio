package com.ctl.ocr.support;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.InvoiceOcr;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("OcrNumericNormalizer")
class OcrNumericNormalizerTest {

    @Test
    @DisplayName("유럽식 3.337,69는 항상 3337.69로 정규화한다")
    void normalize_europeanWithBothSeparators() {
        var style = OcrNumericNormalizer.NumberFormatStyle.EUROPEAN;

        assertThat(OcrNumericNormalizer.normalize("3.337,69", style)).isEqualTo("3337.69");
        assertThat(OcrNumericNormalizer.normalize("8.500,00", style)).isEqualTo("8500");
    }

    @Test
    @DisplayName("쉼표만 제거된 3.33769는 유럽식 누락 보정으로 3337.69가 된다")
    void repairEuropeanMissingComma_fixesStrippedComma() {
        assertThat(OcrNumericNormalizer.repairEuropeanMissingComma("3.33769")).isEqualTo("3337.69");
    }

    @Test
    @DisplayName("invoice 그룹 전체에 동일 규칙을 적용한다")
    void normalizeInvoiceGroup_appliesConsistentFormat() {
        List<InvoiceOcr> lines = List.of(
                InvoiceOcr.builder()
                        .invoiceTotal("3.337,69")
                        .unitPrice("3.33769")
                        .extendedPrice("3337.69")
                        .quantity("1.000")
                        .build()
        );

        List<InvoiceOcr> normalized = OcrNumericNormalizer.normalizeInvoiceGroup(lines);

        assertThat(normalized.getFirst().getInvoiceTotal()).isEqualTo("3337.69");
        assertThat(normalized.getFirst().getUnitPrice()).isEqualTo("3337.69");
        assertThat(normalized.getFirst().getExtendedPrice()).isEqualTo("3337.69");
        assertThat(normalized.getFirst().getQuantity()).isEqualTo("1");
    }

    @Test
    @DisplayName("unitPrice와 extendedPrice가 같으면 quantity는 1이다")
    void reconcileQuantity_whenUnitEqualsExtended_returnsOne() {
        InvoiceOcr line = InvoiceOcr.builder()
                .quantity("1000")
                .unitPrice("951.41")
                .extendedPrice("951.41")
                .build();

        InvoiceOcr reconciled = OcrNumericNormalizer.reconcileQuantity(line);

        assertThat(reconciled.getQuantity()).isEqualTo("1");
    }
}
