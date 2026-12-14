package com.ctl.member.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

public final class MemberListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "m.id",
            "loginId", "m.login_id",
            "name", "mi.name",
            "email", "mi.email",
            "department", "d.name",
            "position", "p.name",
            "status", "m.status"
    );

    private MemberListSortColumns() {
    }
}
