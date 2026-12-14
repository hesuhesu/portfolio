package com.ctl.member.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 사용자 목록 컬럼별 필터(searchField) 허용 컬럼.
 *
 * <p>프론트 key → SQL 표현식 (화이트리스트). 목록·정렬에 노출되는 컬럼과 동일 계열을 유지한다.
 * status/position/loginId 등은 별도 필터도 있으나 부분일치 검색 대상은 여기에서 허용.
 */
public final class MemberListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(m.id AS CHAR)");
        ALLOWED.put("loginId", "m.login_id");
        ALLOWED.put("name", "mi.name");
        ALLOWED.put("email", "mi.email");
        ALLOWED.put("department", "d.name");
        ALLOWED.put("position", "p.name");
        ALLOWED.put("status", "m.status");
    }

    private MemberListSearchColumns() {
    }
}
