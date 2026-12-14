package com.ctl.progress.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

/**
 * 업무 진행 현황 목록 정렬 — 단일 컬럼만 ORDER BY 적용.
 *
 * <p>테이블 헤더 ↔ sortBy 매핑
 * <ul>
 *   <li>No. → id</li>
 *   <li>Invoice No. → invoiceNo</li>
 *   <li>B/L No. → billOfLandingNumber</li>
 *   <li>수입자 → companyName</li>
 *   <li>Risk Score → riskScore</li>
 *   <li>등급 → degree</li>
 *   <li>상태 → status</li>
 *   <li>긴급 → isEmergency</li>
 *   <li>검증일 → validationDatetime</li>
 * </ul>
 */
public final class WorkProgressListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "ps.id"),
            Map.entry("invoiceNo", "ps.invoice_no"),
            Map.entry("billOfLandingNumber", "ps.bill_of_landing_number"),
            Map.entry("companyName", "ps.company_name"),
            Map.entry("riskScore", "ps.risk_score"),
            Map.entry("degree", "ps.degree"),
            Map.entry("status", "ps.status"),
            Map.entry("isEmergency", "ps.is_emergency"),
            Map.entry("validationDatetime", "ps.validation_datetime")
    );

    private WorkProgressListSortColumns() {
    }
}