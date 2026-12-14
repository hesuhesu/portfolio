package com.ctl.special.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 업체 지시사항(company_instruction) 목록 컬럼별 필터(searchField) 허용 컬럼.
 * 정렬 컬럼과 동일 계열. author 는 created_by 조인의 member_info.name 을 참조한다.
 */
public final class CompanyInstructionListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(ci.id AS CHAR)");
        ALLOWED.put("instructionId", "ci.instruction_id");
        ALLOWED.put("title", "ci.title");
        ALLOWED.put("content", "ci.content");
        ALLOWED.put("author", "created_mi.name");
        ALLOWED.put("createdAt", "CAST(ci.created_at AS CHAR)");
    }

    private CompanyInstructionListSearchColumns() {
    }
}
