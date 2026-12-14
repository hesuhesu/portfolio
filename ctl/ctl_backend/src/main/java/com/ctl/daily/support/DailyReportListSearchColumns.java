package com.ctl.daily.support;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/**
 * 데일리 리포트 목록 검색 가능 컬럼 (목록 응답 필드와 동일).
 */
public final class DailyReportListSearchColumns {

    /** 미입력 시 전체 필드 OR 검색 */
    public static final String ALL = "";

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("deliveryNo", "drd.delivery_no");
        ALLOWED.put("lineNo", "drd.line_no");
        ALLOWED.put("orderNo", "drd.order_no");
        ALLOWED.put("materialNo", "drd.material_no");
        ALLOWED.put("description", "drd.description");
        ALLOWED.put("qty", "CAST(drd.qty AS CHAR)");
        ALLOWED.put("uom", "drd.uom");
        ALLOWED.put("unitPrice", "CAST(drd.unit_price AS CHAR)");
        ALLOWED.put("extendedPrice", "CAST(drd.extended_price AS CHAR)");
        ALLOWED.put("coo", "drd.coo");
        ALLOWED.put("hts2000", "drd.hts_2000");
        ALLOWED.put("trackNumber", "drd.track_number");
    }

    public static final Set<String> KEYS = ALLOWED.keySet();

    private DailyReportListSearchColumns() {
    }

    public static boolean isAllowed(String searchField) {
        return searchField != null && ALLOWED.containsKey(searchField);
    }
}
