package com.ctl.progress.support;

import com.ctl.common.search.ProgressStatusSearchExpressions;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 업무 진행 현황 목록 컬럼별 필터(searchField) 허용 컬럼.
 *
 * <p>테이블 헤더/응답 필드와 동일 매핑. 화이트리스트로 사용된다.
 * 숫자 컬럼은 부분 일치 지원을 위해 CAST 처리한다.
 */
public final class WorkProgressListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(ps.id AS CHAR)");
        ALLOWED.put("invoiceNo", "ps.invoice_no");
        ALLOWED.put("billOfLandingNumber", "ps.bill_of_landing_number");
        ALLOWED.put("companyName", "ps.company_name");
        ALLOWED.put("riskScore", "CAST(ps.risk_score AS CHAR)");
        ALLOWED.put("degree", "ps.degree");
        ALLOWED.put("status", ProgressStatusSearchExpressions.STATUS_PS);
        ALLOWED.put("isEmergency", ProgressStatusSearchExpressions.EMERGENCY_PS);
        ALLOWED.put("validationDatetime", "CAST(ps.validation_datetime AS CHAR)");
    }

    private WorkProgressListSearchColumns() {
    }
}
