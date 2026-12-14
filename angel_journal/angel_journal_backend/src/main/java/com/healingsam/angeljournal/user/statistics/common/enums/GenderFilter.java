package com.healingsam.angeljournal.user.statistics.common.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

/**
 * 성별 필터 옵션 (CLASS/MONTH 기준용)
 *
 * - ALL: 전체 (여과 없음, 남+여 포함)
 * - M: 남자만
 * - F: 여자만
 * - UNKNOWN: 성별 미지정
 */
@Getter
@Schema(description = "성별 필터 (ALL:전체, M:남자, F:여자, UNKNOWN:미지정)")
public enum GenderFilter {
    ALL("전체", null),          // No filter in SQL
    M("남자", "M"),             // WHERE gender = 'M'
    F("여자", "F"),             // WHERE gender = 'F'
    UNKNOWN("미지정", null);    // WHERE gender IS NULL

    private final String label;
    private final String dbValue;

    GenderFilter(String label, String dbValue) {
        this.label = label;
        this.dbValue = dbValue;
    }

    /**
     * 레이블 반환
     */
    public String getLabel() {
        return label;
    }

    /**
     * DB 값 반환
     */
    public String getDbValue() {
        return dbValue;
    }

    /**
     * SQL에서 필터를 적용할지 여부 (dbValue != null이면 필터 적용)
     */
    public boolean isFilterApplied() {
        return dbValue != null;
    }
}
