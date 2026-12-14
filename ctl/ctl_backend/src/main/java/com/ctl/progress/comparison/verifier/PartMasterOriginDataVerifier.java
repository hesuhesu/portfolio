package com.ctl.progress.comparison.verifier;

import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.support.OriginDataComparisonType;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Part Master 검증.
 * <p>
 * DR HS ↔ 파트마스터 HS / INV HS ↔ 파트마스터 HS 비교는 사용하지 않는다.
 * (EAV 전환 이후 detail partItems 는 비워 둔다.)
 */
@Component
public class PartMasterOriginDataVerifier implements OriginDataVerifier {

    @Override
    public OriginDataComparisonType supports() {
        return OriginDataComparisonType.PART;
    }

    @Override
    public OriginDataComparisonOutcome verify(OriginDataSources sources) {
        return OriginDataComparisonOutcome.builder().items(List.of()).build();
    }
}
