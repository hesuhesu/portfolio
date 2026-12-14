package com.ctl.dashboard.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/**
 * 대시보드 진행중인 업무 목록 정렬 컬럼.
 */
public final class DashboardWorkListSortColumns {

    public static final String DEFAULT_SORT_BY = "validationDatetime";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "ps.id"),
            Map.entry("degree", "ps.degree"),
            Map.entry("status", "ps.status"),
            Map.entry("billOfLandingNumber", "ps.bill_of_landing_number"),
            Map.entry("reviewNeededCount", "review_needed_count"),
            Map.entry("isEmergency", "ps.is_emergency"),
            Map.entry("uploaderName", "uploader_name"),
            Map.entry("riskScore", "ps.risk_score"),
            Map.entry("validationDatetime", "ps.validation_datetime")
    );

    private DashboardWorkListSortColumns() {
    }
}
