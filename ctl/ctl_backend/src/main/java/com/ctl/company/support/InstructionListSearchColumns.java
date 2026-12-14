package com.ctl.company.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 업체관리 요청사항(지시사항) 목록 컬럼별 필터(searchField) 허용 컬럼.
 * alias {@code i.} (instruction 테이블).
 */
public final class InstructionListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(i.id AS CHAR)");
        ALLOWED.put("instructionId", "i.instruction_id");
        ALLOWED.put("title", "i.title");
        ALLOWED.put("content", "i.content");
        ALLOWED.put("author", "i.author");
        ALLOWED.put("createdAt", "CAST(i.created_at AS CHAR)");
    }

    private InstructionListSearchColumns() {
    }
}
