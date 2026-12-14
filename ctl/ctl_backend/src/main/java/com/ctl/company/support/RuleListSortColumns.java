package com.ctl.company.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/** 룰 목록 정렬 허용 컬럼 */
public final class RuleListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "r.id",
            "ruleId", "r.rule_id",
            "condition", "r.`condition`",
            "detail", "r.detail",
            "purpose", "r.purpose",
            "riskScore", "r.risk_score",
            "weight", "r.weight",
            "createdAt", "r.created_at"
    );

    private RuleListSortColumns() {
    }
}
