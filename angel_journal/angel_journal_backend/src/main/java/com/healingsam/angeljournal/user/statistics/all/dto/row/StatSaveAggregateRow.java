package com.healingsam.angeljournal.user.statistics.all.dto.row;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * stat_save 테이블 합산 조회 결과 DTO
 *
 * request 조건(schoolOid, schoolSub, genderIncluded)에 따라 SUM(stat_cnt)을 그룹핑하여 반환
 *
 * @author Claude (Code Generation)
 * @since 2025-11-27
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatSaveAggregateRow {

    /** 년도 (YYYY) */
    private String year;

    /** 월 (MM) */
    private String month;

    /** 성별 (M/F or null) - genderIncluded=false면 null */
    private String gender;

    /** 증상 카테고리 코드 */
    private String sympCatcode;

    /** 수기입력 값 합계 (SUM(stat_cnt)) */
    private Integer totalStatCnt;

    /** 수기입력 여부 (MAX(stat_cnt > 0)) - 1=true, 0=false */
    private Integer isManualInput;
}
