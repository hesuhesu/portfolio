package com.healingsam.angeljournal.user.statistics.category.dto.res;

import com.healingsam.angeljournal.common.enums.GenderRangeType;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.category.dto.row.CategoryStatisticsRow;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * 증상 계통별 통계 응답 래퍼
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryStatisticsWrapperRes {

    @Schema(description = "증상 계통 목록")
    private List<SymptomCategoryRow> categories;

    @Schema(description = "통계 테이블 행 (학년/반/월별 + 학년 소계)")
    private List<CategoryStatisticsRow> rows;

    @Schema(description = "전체 합계 행 (rowKey='total')")
    private CategoryRowRes rowSummary;

    private GenderRangeType genderRange;
}
