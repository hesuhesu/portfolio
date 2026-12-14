package com.ctl.common.search;

/**
 * progress_status 상태·긴급 여부 컬럼 필터용 SQL 표현식.
 *
 * <p>화면에는 한글 라벨(승인 완료 등)이 보이지만 DB에는 COMPLETE 등 코드가 저장된다.
 * searchField LIKE 가 코드·한글 라벨 모두에 걸리도록 CONCAT 검색 표현식을 제공한다.
 */
public final class ProgressStatusSearchExpressions {

    private ProgressStatusSearchExpressions() {
    }

    /**
     * ps.status 검색 — 코드 + 화면 라벨(별칭 포함) 부분 일치.
     * <p>화면별 라벨: 대기(승인 처리) · 검토 대기(업무 진행) · 승인 대기(대시보드) 등
     */
    public static final String STATUS_PS = statusOf("ps.status");

    /**
     * 임의 상태 컬럼(예: crl.status_before)용 코드+한글 라벨 검색 표현식.
     *
     * @param column SQL 컬럼 식별자 (화이트리스트에서만 호출)
     */
    public static String statusOf(String column) {
        // 컬럼명은 ALLOWED 화이트리스트 상수에서만 넘어오므로 인젝션 위험 없음
        return ("""
                CASE %1$s
                    WHEN 'REQUEST' THEN CONCAT(%1$s, '/승인 요청')
                    WHEN 'WAITING' THEN CONCAT(%1$s, '/대기/검토 대기/승인 대기')
                    WHEN 'COMPLETE' THEN CONCAT(%1$s, '/승인 완료')
                    WHEN 'AUTO' THEN CONCAT(%1$s, '/자동 처리')
                    ELSE CAST(%1$s AS CHAR)
                END
                """.formatted(column)).replace('\n', ' ').trim();
    }

    /**
     * ps.is_emergency 검색 — 0/1·true/false·긴급/대기 라벨.
     */
    public static final String EMERGENCY_PS = """
            CASE WHEN COALESCE(ps.is_emergency, 0) = 1
                THEN '1/true/긴급'
                ELSE '0/false/대기'
            END
            """.replace('\n', ' ').trim();
}
