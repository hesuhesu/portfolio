package com.ctl.progress.comparison.domain;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("OriginDataSources")
class OriginDataSourcesTest {

    @Test
    @DisplayName("delivery_no + line_no 복합키로 DR 라인을 찾는다")
    void findDailyReportLine_matchesByDeliveryNoAndLineNo() {
        OriginDataSources sources = OriginDataSources.builder()
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("815896472")
                                .lineNo("20")
                                .materialNo("MAT-A")
                                .build()
                ))
                .build();

        assertThat(sources.findDailyReportLine("815896472", "20"))
                .map(DailyReportData::getMaterialNo)
                .contains("MAT-A");
    }

    @Test
    @DisplayName("invoice OCR lineNo가 비어 있으면 DR 라인을 찾지 않는다")
    void findDailyReportLine_returnsEmptyWhenInvoiceLineNoMissing() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder().invoiceNo("815896472").build())
                .dailyReportLines(List.of(
                        DailyReportData.builder()
                                .deliveryNo("815896472")
                                .lineNo("10")
                                .materialNo("21-042023-08")
                                .build()
                ))
                .build();

        assertThat(sources.findDailyReportLine(
                InvoiceOcr.builder()
                        .invoiceNo("815896472")
                        .materialNo("21-042023-08")
                        .build()
        )).isEmpty();
    }

    @Test
    @DisplayName("normalizeLineNo는 10과 10.0을 동일하게 본다")
    void normalizeLineNo_treatsNumericFormatsAsEqual() {
        assertThat(OriginDataSources.normalizeLineNo("10")).isEqualTo("10");
        assertThat(OriginDataSources.normalizeLineNo("10.0")).isEqualTo("10");
    }
}
