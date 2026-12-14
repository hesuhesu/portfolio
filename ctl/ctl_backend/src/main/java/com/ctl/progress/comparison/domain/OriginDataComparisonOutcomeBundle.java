package com.ctl.progress.comparison.domain;

import com.ctl.progress.support.OriginDataComparisonType;
import java.util.EnumMap;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 4개 탭 Verifier 결과 묶음 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OriginDataComparisonOutcomeBundle {

    private Map<OriginDataComparisonType, OriginDataComparisonOutcome> outcomes;

    public OriginDataComparisonOutcome outcomeOf(OriginDataComparisonType type) {
        if (outcomes == null) {
            return OriginDataComparisonOutcome.builder().build();
        }
        return outcomes.getOrDefault(type, OriginDataComparisonOutcome.builder().build());
    }

    public static OriginDataComparisonOutcomeBundle of(
            Map<OriginDataComparisonType, OriginDataComparisonOutcome> outcomes
    ) {
        return OriginDataComparisonOutcomeBundle.builder()
                .outcomes(new EnumMap<>(outcomes))
                .build();
    }
}
