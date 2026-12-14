package com.ctl.daily.dto;

import com.ctl.common.search.ResolvedSearchField;
import java.util.List;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class DailyReportListSearchCondition {

    /** null이면 전체 OR 검색 없음 */
    private final String searchKeyword;

    /** 컬럼별 AND 필터 (비어 있으면 미적용) */
    private final List<ResolvedSearchField> searchFields;

    private final String orderBy;
}
