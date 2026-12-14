package com.ctl.special.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/** 업체 지시사항 목록 정렬 허용 컬럼 */
public final class CompanyInstructionListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "ci.id",
            "instructionId", "ci.instruction_id",
            "title", "ci.title",
            "author", "created_mi.name",
            "createdAt", "ci.created_at"
    );

    private CompanyInstructionListSortColumns() {
    }
}
