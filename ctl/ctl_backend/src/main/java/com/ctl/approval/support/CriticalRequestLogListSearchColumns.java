package com.ctl.approval.support;

import com.ctl.common.search.ProgressStatusSearchExpressions;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 승인 요청 로그(critical_request_log) 목록 컬럼별 필터 허용 컬럼.
 * 목록/정렬 컬럼과 동일 계열을 유지한다.
 * <p>변경 전/후 상태는 화면 한글 라벨(대기, 승인 요청 등)과 DB 코드 모두 검색 가능.
 */
public final class CriticalRequestLogListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(crl.id AS CHAR)");
        ALLOWED.put("invoiceNo", "crl.invoice_no");
        ALLOWED.put("billOfLandingNumber", "crl.bill_of_landing_number");
        ALLOWED.put("companyName", "crl.company_name");
        ALLOWED.put("requesterName", "crl.requester_name");
        ALLOWED.put("approverName", "crl.approver_name");
        ALLOWED.put("approverPositionName", "crl.approver_position_name");
        ALLOWED.put("approverDepartmentName", "crl.approver_department_name");
        ALLOWED.put("requestDate", "CAST(crl.request_date AS CHAR)");
        ALLOWED.put("isEmergency",
                "CASE WHEN COALESCE(crl.is_emergency, 0) = 1 THEN '1/true/긴급' ELSE '0/false/대기' END");
        // 화면 라벨(대기·승인 요청 등) · 코드(WAITING·REQUEST 등) 모두 LIKE 대상
        ALLOWED.put("statusBefore", ProgressStatusSearchExpressions.statusOf("crl.status_before"));
        ALLOWED.put("statusAfter", ProgressStatusSearchExpressions.statusOf("crl.status_after"));
        ALLOWED.put("createdAt", "CAST(crl.created_at AS CHAR)");
    }

    private CriticalRequestLogListSearchColumns() {
    }
}
