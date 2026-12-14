package com.ctl.progress.support;

import com.ctl.common.exception.CommonExceptions;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

/** 원본 데이터 비교 탭 유형 */
@Getter
@RequiredArgsConstructor
public enum OriginDataComparisonType {

    INV_DR("INV ↔ DR"),
    BL_PL("B/L ↔ P/L"),
    INV_INTERNAL("INV 내부"),
    PART("Part 검증");

    private final String label;

    public static OriginDataComparisonType from(String value) {
        if (value == null || value.isBlank()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [type]");
        }
        try {
            return OriginDataComparisonType.valueOf(value.trim());
        } catch (IllegalArgumentException ex) {
            throw new CommonExceptions(INVALID_PARAMETER, " [type]");
        }
    }
}
