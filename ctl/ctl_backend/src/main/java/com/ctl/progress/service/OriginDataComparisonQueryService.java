package com.ctl.progress.service;

import com.ctl.progress.comparison.OriginDataComparisonResponseMapper;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.query.OriginDataSourceLoader;
import com.ctl.progress.comparison.verifier.OriginDataVerifierRegistry;
import com.ctl.progress.dto.res.WorkProgressOriginDataComparisonRes;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 원본 데이터 비교 조회 유스케이스 */
@Service
@RequiredArgsConstructor
public class OriginDataComparisonQueryService {

    private final OriginDataSourceLoader originDataSourceLoader;
    private final OriginDataVerifierRegistry originDataVerifierRegistry;
    private final OriginDataComparisonResponseMapper originDataComparisonResponseMapper;

    /** 4개 탭 비교 결과를 한 번에 조회 */
    @Transactional(readOnly = true)
    public WorkProgressOriginDataComparisonRes getComparisons(Long progressStatusId) {
        ProgressCase progressCase = originDataSourceLoader.loadProgressCase(progressStatusId);
        OriginDataSources sources = originDataSourceLoader.load(progressCase);
        return originDataComparisonResponseMapper.toRes(originDataVerifierRegistry.verifyAll(sources));
    }
}
