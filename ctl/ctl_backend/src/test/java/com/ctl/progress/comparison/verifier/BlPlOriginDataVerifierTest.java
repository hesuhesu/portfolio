package com.ctl.progress.comparison.verifier;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("BlPlOriginDataVerifier")
class BlPlOriginDataVerifierTest {

    private final BlPlOriginDataVerifier verifier = new BlPlOriginDataVerifier(new FieldEquivalencePolicy());

    @Test
    @DisplayName("B/L pieces와 P/L 합산 pieces가 일치하면 matched=true")
    void verify_matchesWhenBlEqualsSumOfPlPieces() {
        OriginDataSources sources = OriginDataSources.builder()
                .progressCase(ProgressCase.builder().invoiceNo("INV-1").billOfLandingNumber("BL-1").build())
                .billOfLanding(BillOfLandingOcr.builder().pieces("75").build())
                .packingLists(List.of(
                        PackingListOcr.builder().pieces("40").build(),
                        PackingListOcr.builder().pieces("35").build()
                ))
                .build();

        var outcome = verifier.verify(sources);

        assertThat(outcome.items()).hasSize(1);
        assertThat(outcome.items().getFirst().isMatched()).isTrue();
        assertThat(outcome.items().getFirst().getRightValue()).isEqualTo("75");
    }
}
