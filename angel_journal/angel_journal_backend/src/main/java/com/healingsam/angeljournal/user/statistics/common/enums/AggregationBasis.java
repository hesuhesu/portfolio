package com.healingsam.angeljournal.user.statistics.common.enums;

/**
 * 통계 집계 기준 열거형
 *
 * grade, hospital 모듈에서 공유하는 집계 기준 Enum입니다.
 * 학년별, 반별, 월별 중 하나의 기준으로 통계를 조회할 때 사용됩니다.
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
public enum AggregationBasis {
    GRADE,   // 학년별 집계
    CLASS,   // 반별 집계 (학년-반)
    MONTH    // 월별 집계
}
