package com.ctl.progress.comparison.verifier;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.progress.comparison.domain.OriginDataComparisonOutcomeBundle;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.support.OriginDataComparisonType;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("OriginDataVerifierRegistry")
class OriginDataVerifierRegistryTest {

    @Test
    @DisplayName("verifyAll은 4개 탭 결과를 모두 반환한다")
    void verifyAll_returnsAllTabOutcomes() {
        FieldEquivalencePolicy policy = new FieldEquivalencePolicy();
        OriginDataVerifierRegistry registry = new OriginDataVerifierRegistry(List.of(
                new InvDrOriginDataVerifier(policy),
                new BlPlOriginDataVerifier(policy),
                new InvInternalOriginDataVerifier(policy),
                new PartMasterOriginDataVerifier()
        ));

        OriginDataComparisonOutcomeBundle bundle = registry.verifyAll(
                com.ctl.progress.comparison.domain.OriginDataSources.builder()
                        .progressCase(com.ctl.progress.comparison.domain.ProgressCase.builder().build())
                        .build()
        );

        assertThat(bundle.getOutcomes()).containsKeys(
                OriginDataComparisonType.INV_DR,
                OriginDataComparisonType.BL_PL,
                OriginDataComparisonType.INV_INTERNAL,
                OriginDataComparisonType.PART
        );
    }
}
