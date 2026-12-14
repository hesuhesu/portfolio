package com.healingsam.angeljournal.user.statistics.utils;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlyCategoryChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlySymptomChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankRes;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomStatisticsRow;
import com.healingsam.angeljournal.user.statistics.all.mapper.StatisticsMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 통계 차트 데이터 생성 전문 컴포넌트
 *
 * StatisticsService에서 차트 생성 로직을 분리하여 단일 책임 원칙 준수
 * 차트 생성, 상위 N개 추출, 월별 집계 등의 로직 담당
 */
@Component
@Slf4j
public class StatisticsChartBuilder {

    private static final int TOP_ITEMS_LIMIT = 5;  // 차트에서 보여줄 상위 항목 개수

    /**
     * 카테고리 차트 데이터 생성 (상위 5개 + etc)
     * allSymptomStats에서 categoryCode별로 합산하여 차트 생성
     *
     * @param allSymptomStats 증상별 통계 데이터
     * @return 상위 5개 카테고리 + etc (값 크기 순 내림차순)
     */
    public Map<String, Integer> buildCategoryChart(List<SymptomStatisticsRow> allSymptomStats) {
        // 1. categoryCode별로 합산
        Map<String, Integer> categoryTotals = new LinkedHashMap<>();
        for (SymptomStatisticsRow stat : allSymptomStats) {
            String categoryCode = stat.getCategoryCode();
            categoryTotals.put(categoryCode,
                categoryTotals.getOrDefault(categoryCode, 0) + stat.getPatientCount());
        }

        // 2. 상위 TOP_ITEMS_LIMIT개 + etc 추출
        return extractTopNWithEtc(categoryTotals);
    }

    /**
     * 증상별 차트 데이터 생성 (각 카테고리당 상위 5개 증상 + etc)
     * M/F/null 모두 합산하여 전체 기간 증상 차트 생성
     *
     * @param allSymptomStats 모든 증상별 통계 데이터 (M/F/null)
     * @return 카테고리별 증상 차트 데이터 (Map<categoryCode, Map<symptomName, count>>)
     */
    public Map<String, Map<String, Integer>> buildSymptomCharts(
        List<SymptomStatisticsRow> allSymptomStats) {

        Map<String, Map<String, Integer>> symptomCharts = new LinkedHashMap<>();

        // 1. 카테고리별 그룹핑
        Map<String, List<SymptomStatisticsRow>> categoryGrouped = allSymptomStats.stream()
            .collect(Collectors.groupingBy(SymptomStatisticsRow::getCategoryCode));

        // 2. 각 카테고리별 차트 생성
        for (Map.Entry<String, List<SymptomStatisticsRow>> entry : categoryGrouped.entrySet()) {
            String categoryCode = entry.getKey();
            List<SymptomStatisticsRow> categorySymptoms = entry.getValue();

            // 증상별 총계 계산 (M/F/null 모두 합산)
            Map<String, Integer> symptomTotals = new LinkedHashMap<>();
            for (SymptomStatisticsRow stat : categorySymptoms) {
                symptomTotals.put(stat.getSymptomName(),
                    symptomTotals.getOrDefault(stat.getSymptomName(), 0) + stat.getPatientCount());
            }

            // 상위 TOP_ITEMS_LIMIT개 + etc 추출
            if (!symptomTotals.isEmpty()) {
                Map<String, Integer> chartData = extractTopNWithEtc(symptomTotals);
                if (!chartData.isEmpty()) {
                    symptomCharts.put(categoryCode, chartData);
                }
            }
        }

        return symptomCharts;
    }

    /**
     * 월별 카테고리 차트 데이터 생성 (전체 합계 기준 상위 5개 카테고리 적용)
     * 전체 기간의 상위 5개 카테고리를 먼저 결정하고, 각 월별로 해당 5개 카테고리의 데이터만 매핑
     * 누락된 월은 0으로 채워서 반환
     *
     * @param allSymptomStats 증상별 통계 데이터 (M/F/null)
     * @param request 검색 요청 (년월 범위)
     * @return 월별 카테고리 차트 목록 (전체 top5 기준)
     */
    public List<MonthlyCategoryChartRes> buildMonthlyCategoryCharts(
        List<SymptomStatisticsRow> allSymptomStats,
        StatisticsSearchReq request) {

        // 1. 전체 합계 기준 상위 TOP_ITEMS_LIMIT개 카테고리 결정
        Map<String, Integer> totalCategoryCount = new LinkedHashMap<>();
        for (SymptomStatisticsRow stat : allSymptomStats) {
            String categoryCode = stat.getCategoryCode();
            totalCategoryCount.put(categoryCode,
                totalCategoryCount.getOrDefault(categoryCode, 0) + stat.getPatientCount());
        }

        // 상위 카테고리 추출 (extractTopNWithEtc 대신 상위 항목들만 필요)
        Map<String, Integer> topNChart = extractTopNWithEtc(totalCategoryCount);
        topNChart.remove("etc");  // etc는 월별 차트에서 제외하고 각 월마다 별도 계산
        Set<String> topCategories = topNChart.keySet();

        // 2. year-month별로 그룹화하고 categoryCode별 집계
        Map<String, Map<String, Integer>> monthlyAgg = new LinkedHashMap<>();

        for (SymptomStatisticsRow stat : allSymptomStats) {
            String yearMonthKey = stat.getYear() + "-" + stat.getMonth();
            Map<String, Integer> monthData = monthlyAgg.computeIfAbsent(
                yearMonthKey, k -> new LinkedHashMap<>());

            monthData.put(stat.getCategoryCode(),
                monthData.getOrDefault(stat.getCategoryCode(), 0) + stat.getPatientCount());
        }

        // 3. 각 월별로 전체 top5 카테고리 기준으로 차트 생성 (누락 월 포함)
        List<MonthlyCategoryChartRes> result = new ArrayList<>();

        // 전체 년월 범위 생성
        List<String> allYearMonths = DateUtils.getYearMonthRangeInclusive(
            request.getStartYearMonth(), request.getEndYearMonth());

        for (String yearMonth : allYearMonths) {
            String[] parts = yearMonth.split("-");
            String year = parts[0];
            String month = parts[1];

            // monthlyAgg에서 해당 year-month 데이터를 찾기 (없으면 빈 맵)
            Map<String, Integer> monthlyCounts = monthlyAgg.getOrDefault(yearMonth, new LinkedHashMap<>());

            // 전체 top 카테고리만 추출 + etc 계산
            Map<String, Integer> chartData = new LinkedHashMap<>();

            for (String topCat : topCategories) {
                chartData.put(topCat, monthlyCounts.getOrDefault(topCat, 0));
            }

            // etc 계산: top 카테고리에 없는 항목들의 합
            int etcSum = monthlyCounts.entrySet().stream()
                .filter(e -> !topCategories.contains(e.getKey()))
                .mapToInt(Map.Entry::getValue)
                .sum();

            if (etcSum > 0) {
                chartData.put("etc", etcSum);
            }

            result.add(MonthlyCategoryChartRes.builder()
                .year(year)
                .month(month)
                .counts(chartData)
                .build());
        }

        return result;
    }

    /**
     * 월별 증상 차트 데이터 생성 (카테고리별 전체 합계 기준 상위 5개 증상 적용)
     * 각 카테고리별 전체 기간의 상위 5개 증상을 먼저 결정하고, 각 월별로 해당 5개 증상의 데이터만 매핑
     * 결과를 categoryCode별로 그룹핑하여 반환
     * 누락된 월은 0으로 채워서 반환
     *
     * @param allSymptomStats 증상별 통계 데이터 (M/F/null)
     * @param request 검색 요청 (년월 범위)
     * @return 카테고리별 그룹핑된 월별-증상 차트 (Map<categoryCode, List<MonthlySymptomChartRes>>)
     */
    public Map<String, List<MonthlySymptomChartRes>> buildMonthlySymptomCharts(
        List<SymptomStatisticsRow> allSymptomStats,
        StatisticsSearchReq request) {

        // 1. 카테고리별 전체 합계 기준 상위 5개 증상 결정
        Map<String, Map<String, Integer>> categorySymptomTotals = new LinkedHashMap<>();
        for (SymptomStatisticsRow stat : allSymptomStats) {
            String categoryCode = stat.getCategoryCode();
            String symptomName = stat.getSymptomName();

            Map<String, Integer> symptomCounts = categorySymptomTotals.computeIfAbsent(
                categoryCode, k -> new LinkedHashMap<>());

            symptomCounts.put(symptomName,
                symptomCounts.getOrDefault(symptomName, 0) + stat.getPatientCount());
        }

        // 각 카테고리별 top TOP_ITEMS_LIMIT 증상 결정
        Map<String, Set<String>> categoryTopSymptoms = new LinkedHashMap<>();
        for (Map.Entry<String, Map<String, Integer>> entry : categorySymptomTotals.entrySet()) {
            String categoryCode = entry.getKey();
            Map<String, Integer> symptomCounts = entry.getValue();

            // extractTopNWithEtc를 사용하여 상위 항목만 추출 (etc 제외)
            Map<String, Integer> topSymptomChart = extractTopNWithEtc(symptomCounts);
            topSymptomChart.remove("etc");
            categoryTopSymptoms.put(categoryCode, topSymptomChart.keySet());
        }

        // 2. year-month-categoryCode별로 그룹화
        Map<String, Map<String, Map<String, Integer>>> monthlyAgg = new LinkedHashMap<>();

        for (SymptomStatisticsRow stat : allSymptomStats) {
            String yearMonthKey = stat.getYear() + "-" + stat.getMonth();
            String categoryCode = stat.getCategoryCode();

            Map<String, Map<String, Integer>> monthData = monthlyAgg.computeIfAbsent(
                yearMonthKey, k -> new LinkedHashMap<>());

            Map<String, Integer> categoryData = monthData.computeIfAbsent(
                categoryCode, k -> new LinkedHashMap<>());

            categoryData.put(stat.getSymptomName(),
                categoryData.getOrDefault(stat.getSymptomName(), 0) + stat.getPatientCount());
        }

        // 3. 각 월-카테고리별로 카테고리별 top5 증상 기준으로 차트 생성 + categoryCode별 그룹핑 (누락 월 포함)
        Map<String, List<MonthlySymptomChartRes>> result = new LinkedHashMap<>();

        // 전체 년월 범위 생성
        List<String> allYearMonths = DateUtils.getYearMonthRangeInclusive(
            request.getStartYearMonth(), request.getEndYearMonth());

        // 모든 카테고리와 모든 년월 조합에 대해 차트 생성
        for (String categoryCode : categoryTopSymptoms.keySet()) {
            List<MonthlySymptomChartRes> categoryCharts = new ArrayList<>();
            Set<String> topSymptoms = categoryTopSymptoms.get(categoryCode);

            for (String yearMonth : allYearMonths) {
                String[] parts = yearMonth.split("-");
                String year = parts[0];
                String month = parts[1];

                // monthlyAgg에서 해당 year-month-category 데이터를 찾기 (없으면 빈 맵)
                Map<String, Map<String, Integer>> monthData = monthlyAgg.getOrDefault(yearMonth, new LinkedHashMap<>());
                Map<String, Integer> symptomCounts = monthData.getOrDefault(categoryCode, new LinkedHashMap<>());

                // 해당 카테고리의 top 증상만 추출 + etc 계산
                Map<String, Integer> countData = new LinkedHashMap<>();

                for (String topSymptom : topSymptoms) {
                    countData.put(topSymptom, symptomCounts.getOrDefault(topSymptom, 0));
                }

                // etc 계산: top 증상에 없는 항목들의 합
                int etcSum = symptomCounts.entrySet().stream()
                    .filter(e -> !topSymptoms.contains(e.getKey()))
                    .mapToInt(Map.Entry::getValue)
                    .sum();

                if (etcSum > 0) {
                    countData.put("etc", etcSum);
                }

                // 월별 차트 추가
                categoryCharts.add(MonthlySymptomChartRes.builder()
                    .year(year)
                    .month(month)
                    .counts(countData)
                    .build());
            }

            // categoryCode별로 그룹핑
            result.put(categoryCode, categoryCharts);
        }

        return result;
    }

    /**
     * 상위 N개 항목 + "그 외" 추출 (기본값: 5개)
     *
     * @param data 아이템별 값 맵 (e.g., 카테고리→카운트)
     * @return 상위 TOP_ITEMS_LIMIT개 + 나머지를 "그 외"로 합산한 맵
     */
    public Map<String, Integer> extractTopNWithEtc(Map<String, Integer> data) {
        return extractTopNWithEtc(data, TOP_ITEMS_LIMIT);
    }

    /**
     * 상위 N개 항목 + "그 외" 추출 (limit 파라미터 지정)
     *
     * @param data 아이템별 값 맵 (e.g., 카테고리→카운트, 증상→카운트)
     * @param limit 상위 N개 항목 개수 (나머지는 "그 외"로 합산)
     * @return 상위 limit개 + 나머지를 "그 외"로 합산한 맵 (LinkedHashMap, 값 기준 내림차순)
     */
    public Map<String, Integer> extractTopNWithEtc(Map<String, Integer> data, int limit) {
        if (data.isEmpty()) {
            return new LinkedHashMap<>();
        }

        // 1. 값 기준 내림차순 정렬
        LinkedHashMap<String, Integer> sorted = data.entrySet()
            .stream()
            .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
            .collect(Collectors.toMap(
                Map.Entry::getKey,
                Map.Entry::getValue,
                (e1, e2) -> e1,
                LinkedHashMap::new
            ));

        // 2. 상위 limit개 추출
        LinkedHashMap<String, Integer> result = new LinkedHashMap<>();
        int count = 0;
        int etcSum = 0;

        for (Map.Entry<String, Integer> entry : sorted.entrySet()) {
            if (count < limit) {
                result.put(entry.getKey(), entry.getValue());
                count++;
            } else {
                etcSum += entry.getValue();
            }
        }

        // 3. etc 추가
        if (etcSum > 0) {
            result.put("그 외", etcSum);
        }

        return result;
    }

    public Map<String, Map<String, Integer>> top5ByInnerValue(
        Map<String, Map<String, Integer>> source
    ) {
        if (source.size() < 5) {
            return Collections.emptyMap();
        }

        return source.entrySet().stream()
            .sorted(
                Comparator
                    .comparingInt(
                        (Map.Entry<String, Map<String, Integer>> e) ->
                            e.getValue().values().iterator().next()
                    )
                    .reversed()
                    .thenComparing(Map.Entry::getKey)
            )
            .limit(5)
            .collect(
                LinkedHashMap::new,
                (map, entry) -> map.put(entry.getKey(), entry.getValue()),
                LinkedHashMap::putAll
            );
    }
}
