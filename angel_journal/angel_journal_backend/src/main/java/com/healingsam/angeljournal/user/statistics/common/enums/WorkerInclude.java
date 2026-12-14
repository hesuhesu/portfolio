package com.healingsam.angeljournal.user.statistics.common.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

/**
 * 교직원 포함 여부 (MONTH 기준용)
 *
 * - INCLUDE: 교직원 포함 (학생 + 교직원)
 * - EXCLUDE: 교직원 제외 (학생만)
 */
@Getter
@Schema(description = "교직원 포함 여부 (INCLUDE:포함, EXCLUDE:제외)")
public enum WorkerInclude {
    INCLUDE("포함", true),
    EXCLUDE("제외", false);

    private final String label;
    private final boolean included;

    WorkerInclude(String label, boolean included) {
        this.label = label;
        this.included = included;
    }

    /**
     * 레이블 반환
     */
    public String getLabel() {
        return label;
    }

    /**
     * 교직원 포함 여부
     */
    public boolean isIncluded() {
        return included;
    }
}
