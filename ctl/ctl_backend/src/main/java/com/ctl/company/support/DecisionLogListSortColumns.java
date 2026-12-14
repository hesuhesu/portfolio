package com.ctl.company.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/** 판단로그 목록 정렬 허용 컬럼 */
public final class DecisionLogListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "dl.id",
            "logId", "dl.log_id",
            "content", "dl.content",
            "inv", "dl.inv",
            "author", "dl.author",
            "createdAt", "dl.created_at"
    );

    private DecisionLogListSortColumns() {
    }
}
