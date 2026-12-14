package com.ctl.result.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 최종 결과지 목록 컬럼별 필터(searchField) 허용 컬럼.
 * 정렬 컬럼과 동일 매핑을 유지한다.
 */
public final class FinalResultListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(fr.id AS CHAR)");
        ALLOWED.put("invoiceNo", "ps.invoice_no");
        ALLOWED.put("url", "fr.url");
        ALLOWED.put("createdAt", "CAST(fr.created_at AS CHAR)");
    }

    private FinalResultListSearchColumns() {
    }
}
