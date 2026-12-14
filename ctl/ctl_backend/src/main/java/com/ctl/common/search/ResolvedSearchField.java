package com.ctl.common.search;

import lombok.Getter;

/**
 * 화이트리스트로 해석된 컬럼 필터 (MyBatis ${column} 안전 사용).
 * column 은 ALLOWED 맵에서 얻은 SQL 표현식으로 사용자 입력이 아니다.
 * columnDefId 가 있으면 동적 컬럼(value 테이블 EXISTS) 필터용이다.
 */
@Getter
public class ResolvedSearchField {

    /** ALLOWED 맵의 SQL 표현식 (예: "m.login_id"). columnDefId 사용 시 null 가능 */
    private final String column;

    /** LIKE 검색어 (사용자 입력) */
    private final String value;

    /** 동적 컬럼 정의 PK (예: part_master_column_def.id). 고정 컬럼 필터 시 null */
    private final Long columnDefId;

    public ResolvedSearchField(String column, String value) {
        this(column, value, null);
    }

    public ResolvedSearchField(String column, String value, Long columnDefId) {
        this.column = column;
        this.value = value;
        this.columnDefId = columnDefId;
    }
}
