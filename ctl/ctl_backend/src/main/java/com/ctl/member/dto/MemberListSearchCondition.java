package com.ctl.member.dto;

import com.ctl.common.model.MemberStatus;
import com.ctl.common.search.ResolvedSearchField;
import java.util.List;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class MemberListSearchCondition {

    private final MemberStatus status;
    private final String searchKeyword;
    private final Long positionId;
    /** 컬럼별 AND 필터 (비어 있으면 미적용) */
    private final List<ResolvedSearchField> searchFields;
    private final String orderBy;
}
