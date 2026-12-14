package com.ctl.special.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 판단로그(decision_log) 목록 컬럼별 필터(searchField) 허용 컬럼.
 * 정렬 컬럼과 동일 계열을 유지한다.
 */
public final class DecisionLogListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(dl.id AS CHAR)");
        ALLOWED.put("logId", "dl.log_id");
        ALLOWED.put("content", "dl.content");
        ALLOWED.put("inv", "dl.inv");
        ALLOWED.put("author", "dl.author");
        ALLOWED.put("createdAt", "CAST(dl.created_at AS CHAR)");
    }

    private DecisionLogListSearchColumns() {
    }
}
