package com.healingsam.angeljournal.user.statistics.all.dto.res;

import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * 전체 계통 통계 검색 응답 래퍼 DTO
 * 년-월-성별 기준 행 구조 + 차트 데이터
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatisticsSearchWrapperRes {

    @Schema(description = "증상 카테고리 목록 (전체 카테고리 코드 및 명칭)")
    private List<SymptomCategoryRow> categories;

    @Schema(description = "통계 테이블 행 (년-월-성별 기준, 모든 카테고리 병합)")
    private List<StatisticRowRes> rows;

    @Schema(description = "카테고리 차트 데이터 (상위 5개 + etc)")
    private Map<String, Integer> categoryChart;

    @Schema(description = "카테고리별 증상 차트 데이터 (각 카테고리당 상위 5개 증상 + etc)")
    private Map<String, Map<String, Integer>> symptomCharts;

    @Schema(description = "월별 카테고리 차트 데이터 (year-month 기준, 전체 합계 기준 상위 5개 카테고리 + etc)")
    private List<MonthlyCategoryChartRes> monthlyCategoryCharts;

    @Schema(description = "월별 증상 차트 데이터 (카테고리별 그룹핑, year-month 기준, 각 카테고리당 전체 합계 기준 상위 5개 증상 + etc)")
    private Map<String, List<MonthlySymptomChartRes>> monthlySymptomCharts;

    @Schema(description = "전체 합계 행 목록 (모든 시간 범위의 성별별 합산) - genderIncluded=true일 때 M/F/ALL 순서로 반환, " +
            "genderIncluded=false일 때 ALL만 반환합니다.")
    private List<StatisticRowRes> rowSummary;

    private  List<SymptomDetailRankWrapper> symptomDetailRank;

    private boolean useGender;
}
