package com.ctl.progress.comparison.verifier;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("PartMasterOriginDataVerifier")
class PartMasterOriginDataVerifierTest {

    private final PartMasterOriginDataVerifier verifier = new PartMasterOriginDataVerifier();

    @Test
    @DisplayName("HS CODE / INV HS 비교는 하지 않고 빈 결과를 반환한다")
    void verify_returnsEmptyItems() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder().companyId(1L).build())
                .invoiceLines(List.of(InvoiceOcr.builder()
                        .invoiceNo("INV-001")
                        .lineNo("10")
                        .materialNo("NEW-001")
                        .hsCode("1234.56")
                        .build()))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(outcome.items()).isEmpty();
    }
}
