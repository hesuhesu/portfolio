package com.ctl.dashboard.support;

import com.ctl.common.search.ProgressStatusSearchExpressions;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 대시보드 진행중인 업무 목록 컬럼별 필터(searchField) 허용 컬럼.
 * FE `DASHBOARD_WORKS_LIST_SORT_COLUMNS` (mainpage/main/hooks/dashboardWorksListSort.ts) 와 매칭.
 */
public final class DashboardWorkListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(ps.id AS CHAR)");
        ALLOWED.put("degree", "ps.degree");
        // 화면 한글 라벨(승인 완료 등) · DB 코드(COMPLETE 등) 모두 검색
        ALLOWED.put("status", ProgressStatusSearchExpressions.STATUS_PS);
        ALLOWED.put("billOfLandingNumber", "ps.bill_of_landing_number");
        ALLOWED.put("reviewNeededCount", "CAST(COALESCE(rdr.review_needed_count, 0) AS CHAR)");
        ALLOWED.put("isEmergency", ProgressStatusSearchExpressions.EMERGENCY_PS);
        ALLOWED.put("uploaderName", "uploader_mi.name");
        ALLOWED.put("riskScore", "CAST(ps.risk_score AS CHAR)");
        ALLOWED.put("validationDatetime", "CAST(ps.validation_datetime AS CHAR)");
    }

    private DashboardWorkListSearchColumns() {
    }
}
