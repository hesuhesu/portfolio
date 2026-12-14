package com.ctl.progress.comparison.verifier;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("InvInternalOriginDataVerifier")
class InvInternalOriginDataVerifierTest {

    private final InvInternalOriginDataVerifier verifier = new InvInternalOriginDataVerifier(new FieldEquivalencePolicy());

    @Test
    @DisplayName("라인 합계와 Invoice Total이 일치하면 matched=true")
    void verify_matchesWhenLineSumEqualsInvoiceTotal() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder().invoiceNo("INV-1").build())
                .invoiceLines(List.of(
                        InvoiceOcr.builder().quantity("10").unitPrice("100").invoiceTotal("1500").build(),
                        InvoiceOcr.builder().quantity("5").unitPrice("100").invoiceTotal("1500").build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(outcome.getSummary()).isNotNull();
        assertThat(outcome.getSummary().isMatched()).isTrue();
        assertThat(outcome.getSummary().getLineSum()).isEqualByComparingTo("1500");
    }
}
