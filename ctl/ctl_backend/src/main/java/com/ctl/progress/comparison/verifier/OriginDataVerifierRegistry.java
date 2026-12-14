package com.ctl.progress.comparison.verifier;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcomeBundle;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.support.OriginDataComparisonType;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

/** type별 OriginDataVerifier 라우팅 */
@Component
public class OriginDataVerifierRegistry {

    private final Map<OriginDataComparisonType, OriginDataVerifier> verifiers;

    public OriginDataVerifierRegistry(List<OriginDataVerifier> verifierList) {
        this.verifiers = verifierList.stream()
                .collect(Collectors.toUnmodifiableMap(OriginDataVerifier::supports, Function.identity()));
    }

    public OriginDataComparisonOutcome verify(OriginDataComparisonType type, OriginDataSources sources) {
        OriginDataVerifier verifier = verifiers.get(type);
        if (verifier == null) {
            throw new CommonExceptions(INVALID_PARAMETER, " [type]");
        }
        return verifier.verify(sources);
    }

    /** 4개 탭 비교를 한 번에 실행 */
    public OriginDataComparisonOutcomeBundle verifyAll(OriginDataSources sources) {
        Map<OriginDataComparisonType, OriginDataComparisonOutcome> outcomes = new java.util.EnumMap<>(
                OriginDataComparisonType.class
        );
        for (Map.Entry<OriginDataComparisonType, OriginDataVerifier> entry : verifiers.entrySet()) {
            outcomes.put(entry.getKey(), entry.getValue().verify(sources));
        }
        return OriginDataComparisonOutcomeBundle.of(outcomes);
    }
}
