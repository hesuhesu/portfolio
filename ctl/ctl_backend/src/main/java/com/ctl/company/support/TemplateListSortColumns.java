package com.ctl.company.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/** 템플릿 목록 정렬 허용 컬럼 */
public final class TemplateListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "t.id",
            "name", "t.name",
            "type", "t.type",
            "description", "t.description"
    );

    private TemplateListSortColumns() {
    }
}
