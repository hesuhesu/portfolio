package com.ctl.company.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 룰 목록(공통·업체 공용) 컬럼별 필터(searchField) 허용 컬럼.
 * 정렬 컬럼과 동일 계열 + ruleId 추가.
 */
public final class RuleListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(r.id AS CHAR)");
        ALLOWED.put("ruleId", "r.rule_id");
        ALLOWED.put("condition", "r.`condition`");
        ALLOWED.put("riskScore", "CAST(r.risk_score AS CHAR)");
        ALLOWED.put("weight", "CAST(r.weight AS CHAR)");
        ALLOWED.put("detail", "r.detail");
        ALLOWED.put("purpose", "r.purpose");
    }

    private RuleListSearchColumns() {
    }
}
