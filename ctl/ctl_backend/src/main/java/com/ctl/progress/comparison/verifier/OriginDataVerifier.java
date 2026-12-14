package com.ctl.progress.comparison.verifier;

import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.support.OriginDataComparisonType;

/** 탭별 원본 데이터 비교 */
public interface OriginDataVerifier {

    OriginDataComparisonType supports();

    OriginDataComparisonOutcome verify(OriginDataSources sources);
}
