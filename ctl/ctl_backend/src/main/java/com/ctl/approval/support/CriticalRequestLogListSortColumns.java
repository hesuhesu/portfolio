package com.ctl.approval.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

public final class CriticalRequestLogListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "crl.id",
            "requestDate", "crl.request_date",
            "createdAt", "crl.created_at",
            "invoiceNo", "crl.invoice_no",
            "billOfLandingNumber", "crl.bill_of_landing_number",
            "companyName", "crl.company_name",
            "requesterName", "crl.requester_name",
            "approverName", "crl.approver_name",
            "isEmergency", "crl.is_emergency"
    );

    private CriticalRequestLogListSortColumns() {
    }
}
