package com.healingsam.angeljournal.user.statistics.grade.dto.res;

import com.healingsam.angeljournal.user.statistics.common.dto.res.BaseStatisticsRowRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 학년/반/월별 통계 행 DTO
 *
 * BaseStatisticsRowRes<Integer>를 상속하여 동적 컬럼 구조를 지원합니다.
 * 기준(aggregationBasis)에 따라 rowKey 형식이 달라집니다:
 * - GRADE: "1" (학년)
 * - CLASS: "1-1" (학년-반)
 * - MONTH: "2024-03" (년-월)
 *
 * counts 맵의 키는 categoryCode입니다. (예: "D" = 소화기계, "C" = 호흡기계)
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class GradeClassRowRes extends BaseStatisticsRowRes<Integer> {

    @Schema(description = "집계 기준별 행 키 설명 (학년: '1', 반: '1-1', 월: '2024-03')")
    private String description;
}
