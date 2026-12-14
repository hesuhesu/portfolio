package com.ctl.approval.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/**
 * 승인 문서 목록 정렬 컬럼.
 */
public final class ApprovalDocumentListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "ps.id"),
            Map.entry("isEmergency", "ps.is_emergency"),
            Map.entry("invoiceNo", "ps.invoice_no"),
            Map.entry("billOfLandingNumber", "ps.bill_of_landing_number"),
            Map.entry("degree", "ps.degree"),
            Map.entry("totalRuleCount", "total_rule_count"),
            Map.entry("outOfRangeRuleCount", "out_of_range_rule_count"),
            Map.entry("requestDate", "ps.request_date"),
            Map.entry("status", "ps.status")
    );

    private ApprovalDocumentListSortColumns() {
    }
}
