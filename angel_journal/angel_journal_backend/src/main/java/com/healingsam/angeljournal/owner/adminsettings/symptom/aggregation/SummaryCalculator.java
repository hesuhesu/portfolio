package com.healingsam.angeljournal.owner.adminsettings.symptom.aggregation;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomRegionDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTargetDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

/**
 * 증상 통계 합계 계산 유틸리티
 * Target별/Region별 데이터의 합계를 계산
 */
public class SummaryCalculator {

    /**
     * 학교급별 합계 계산
     *
     * @param dataList 학교급별 집계 데이터 리스트
     * @return 합계 데이터
     */
    public static AdminSymptomTargetDataRes calculateTargetSummary(List<AdminSymptomTargetDataRes> dataList) {
        if (dataList == null || dataList.isEmpty()) {
            return null;
        }

        // 방문자 수 합산
        int totalVisitorCount = dataList.stream()
                .mapToInt(AdminSymptomTargetDataRes::getVisitorCount)
                .sum();

        int totalCount = dataList.stream()
                .mapToInt(AdminSymptomTargetDataRes::getTotalCount)
                .sum();

        // 증상별 횟수 합산
        Map<String, Integer> symptomCounts = new HashMap<>();
        for (AdminSymptomTargetDataRes data : dataList) {
            for (SymptomDetailRes symptom : data.getSymptoms()) {
                symptomCounts.merge(symptom.getCode(), symptom.getCount(), Integer::sum);
            }
        }

        // 비율 재계산
        Map<String, Double> symptomRatios = calculateRatios(symptomCounts, totalCount);

        // 증상 리스트 생성
        List<SymptomDetailRes> symptoms = buildSymptomDetailList(symptomCounts, symptomRatios, null);

        return AdminSymptomTargetDataRes.forSummary(totalVisitorCount, totalCount, symptoms);
    }

    /**
     * 지역별 합계 계산
     *
     * @param dataList 지역별 집계 데이터 리스트
     * @return 합계 데이터
     */
    public static AdminSymptomRegionDataRes calculateRegionSummary(List<AdminSymptomRegionDataRes> dataList) {
        if (dataList == null || dataList.isEmpty()) {
            return null;
        }

        // 방문자 수 합산
        int totalVisitorCount = dataList.stream()
                .mapToInt(AdminSymptomRegionDataRes::getVisitorCount)
                .sum();

        int totalCount = dataList.stream()
                .mapToInt(AdminSymptomRegionDataRes::getTotalCount)
                .sum();

        // 증상별 횟수 합산
        Map<String, Integer> symptomCounts = new HashMap<>();
        for (AdminSymptomRegionDataRes data : dataList) {
            for (SymptomDetailRes symptom : data.getSymptoms()) {
                symptomCounts.merge(symptom.getCode(), symptom.getCount(), Integer::sum);
            }
        }

        // 비율 재계산
        Map<String, Double> symptomRatios = calculateRatios(symptomCounts, totalCount);

        // 지역별 비율은 모두 100.0 (전국 전체이므로)
        Map<String, Double> regionRatios = new HashMap<>();
        for (String code : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            regionRatios.put(code, 100.0);
        }

        // 증상 리스트 생성
        List<SymptomDetailRes> symptoms = buildSymptomDetailList(symptomCounts, symptomRatios, regionRatios);

        return AdminSymptomRegionDataRes.forSummary(totalVisitorCount, totalCount, symptoms);
    }

    /**
     * 증상별 비율 계산 (소수점 1자리)
     * 비율 = (해당 증상 횟수 / 전체 횟수) * 100
     */
    private static Map<String, Double> calculateRatios(Map<String, Integer> symptomCounts, int totalCount) {
        Map<String, Double> ratios = new HashMap<>();

        for (String symptom : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            int count = symptomCounts.getOrDefault(symptom, 0);
            ratios.put(symptom, calculateRatio(count, totalCount));
        }

        return ratios;
    }

    /**
     * 단일 비율 계산
     * (분자 / 분모) * 100, 소수점 1자리 반올림
     */
    private static double calculateRatio(int numerator, int denominator) {
        if (denominator == 0) {
            return 0.0;
        }

        return BigDecimal.valueOf(numerator)
                .multiply(BigDecimal.valueOf(100))
                .divide(BigDecimal.valueOf(denominator), 1, RoundingMode.HALF_UP)
                .doubleValue();
    }

    /**
     * 증상 상세 리스트 생성 (15개 증상)
     */
    private static List<SymptomDetailRes> buildSymptomDetailList(
            Map<String, Integer> symptomCounts,
            Map<String, Double> symptomRatios,
            Map<String, Double> regionRatios
    ) {
        List<SymptomDetailRes> symptoms = new ArrayList<>();

        for (String code : Constant.SC_CODE_ORDER) {
            String name = Constant.SC_USED.get(code);
            Integer count = symptomCounts.getOrDefault(code, 0);
            Double ratio = symptomRatios.getOrDefault(code, 0.0);
            Double regionRatio = regionRatios != null ? regionRatios.getOrDefault(code, 0.0) : null;

            symptoms.add(SymptomDetailRes.of(code, name, count, ratio, regionRatio));
        }

        return symptoms;
    }
}
