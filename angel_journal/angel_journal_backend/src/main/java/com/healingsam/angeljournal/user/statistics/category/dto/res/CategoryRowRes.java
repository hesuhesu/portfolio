package com.healingsam.angeljournal.user.statistics.category.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 증상 계통별 통계 테이블 행 DTO
 *
 * 기준(aggregationBasis)에 따라 rowKey 형식이 달라집니다:
 * - GRADE: "1" (학년)
 * - CLASS: "1-1" (학년-반)
 * - MONTH: "2024-03" (년-월)
 * - Subtotal: "1-subtotal" (학년 소계)
 * - Total: "total" (전체 합계)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryRowRes {

    @Schema(description = "행 키 (학년/반/월에 따라 다름: '1' or '1-1' or '2024-03' or '1-subtotal' or 'total')")
    private String rowKey;

    @Schema(description = "행 라벨 (표시용: '1학년' or '1학년 1반' or '2024년 3월' or '1학년 합계' or '전체 합계')")
    private String rowLabel;

    @Schema(description = "남학생 건수")
    private Integer male;

    @Schema(description = "여학생 건수")
    private Integer female;

    @Schema(description = "합계 (남 + 여)")
    private Integer total;
}
