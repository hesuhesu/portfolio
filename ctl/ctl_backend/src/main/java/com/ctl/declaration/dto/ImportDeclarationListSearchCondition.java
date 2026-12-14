package com.ctl.declaration.dto;

import com.ctl.common.search.ResolvedSearchField;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ImportDeclarationListSearchCondition {

    private final String searchKeyword;
    private final String transactionType;
    private final String importType;
    /** 컬럼별 AND 필터 (비어 있으면 미적용) */
    private final List<ResolvedSearchField> searchFields;
    private final String orderBy;
}
