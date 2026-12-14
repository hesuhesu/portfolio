package com.healingsam.angeljournal.user.statistics.grade.dto.res;

import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlyCategoryChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlySymptomChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankWrapper;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * 학년/반/월별 통계 응답 래퍼 DTO
 *
 * statistics/all 모듈의 StatisticsSearchWrapperRes와 동일한 구조를 따릅니다.
 * 기준(aggregationBasis)에 따라 rows의 rowKey 형식이 달라집니다:
 * - GRADE: "1" (학년)
 * - CLASS: "1-1" (학년-반)
 * - MONTH: "2024-03" (년-월)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GradeClassStatisticsWrapperRes {

    @Schema(description = "증상 카테고리 목록 (전체 카테고리)")
    private List<SymptomCategoryRow> categories;

    @Schema(description = "통계 테이블 행 (기준별로 집계, 동적 증상 컬럼 포함)")
    private List<GradeClassRowRes> rows;

    @Schema(description = "카테고리 차트 데이터 (상위 5개 + etc)")
    private Map<String, Integer> categoryChart;

    @Schema(description = "카테고리별 증상 차트 데이터 (각 카테고리당 상위 5개 증상 + etc)")
    private Map<String, Map<String, Integer>> symptomCharts;

    @Schema(description = "월별 카테고리 차트 데이터 (year-month 기준, 상위 5개 + etc)")
    private List<MonthlyCategoryChartRes> monthlyCategoryCharts;

    @Schema(description = "월별 증상 차트 데이터 (카테고리별 그룹핑, year-month 기준)")
    private Map<String, List<MonthlySymptomChartRes>> monthlySymptomCharts;

    @Schema(description = "성별 요약 행 (M/F/ALL, 3줄 또는 1줄)")
    private List<GradeClassRowRes> rowSummary;

    private AggregationBasis aggregationBasis;

    private  List<SymptomDetailRankWrapper> symptomDetailRank;
}
