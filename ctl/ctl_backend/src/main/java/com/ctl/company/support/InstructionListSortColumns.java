package com.ctl.company.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/** 업체 요청사항(지시사항) 목록 정렬 허용 컬럼 */
public final class InstructionListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "i.id",
            "instructionId", "i.instruction_id",
            "title", "i.title",
            "author", "i.author",
            "createdAt", "i.created_at"
    );

    private InstructionListSortColumns() {
    }
}
