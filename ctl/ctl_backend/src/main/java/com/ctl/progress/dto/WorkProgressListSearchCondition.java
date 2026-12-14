package com.ctl.progress.dto;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.search.ResolvedSearchField;
import java.time.LocalDate;
import java.util.List;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class WorkProgressListSearchCondition {

    private final LocalDate startDate;
    private final LocalDate endDate;
    private final ProgressDegree degree;
    private final WorkProgressStatus status;
    private final String searchKeyword;
    /** 컬럼별 AND 필터 (비어 있으면 미적용) */
    private final List<ResolvedSearchField> searchFields;
    private final String orderBy;
}
