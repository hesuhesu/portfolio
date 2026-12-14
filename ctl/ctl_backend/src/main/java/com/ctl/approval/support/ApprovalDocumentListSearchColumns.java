package com.ctl.approval.support;

import com.ctl.common.search.ProgressStatusSearchExpressions;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 승인 문서 목록 컬럼별 필터(searchField) 허용 컬럼.
 * <p>목록 컬럼과 정렬 컬럼을 참고하여 필드 화이트리스트를 구성한다.
 * 서브쿼리로 얻은 Rule 카운트는 별칭(total_rule_count/out_of_range_rule_count)이 whereClause 실행 시점엔
 * 존재하지 않으므로 검색 대상에서 제외한다.
 */
public final class ApprovalDocumentListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(ps.id AS CHAR)");
        ALLOWED.put("isEmergency", ProgressStatusSearchExpressions.EMERGENCY_PS);
        ALLOWED.put("invoiceNo", "ps.invoice_no");
        ALLOWED.put("billOfLandingNumber", "ps.bill_of_landing_number");
        ALLOWED.put("degree", "ps.degree");
        ALLOWED.put("requestDate", "CAST(ps.request_date AS CHAR)");
        ALLOWED.put("status", ProgressStatusSearchExpressions.STATUS_PS);
    }

    private ApprovalDocumentListSearchColumns() {
    }
}
