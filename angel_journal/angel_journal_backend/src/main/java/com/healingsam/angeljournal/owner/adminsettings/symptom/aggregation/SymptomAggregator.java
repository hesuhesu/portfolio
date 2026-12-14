package com.healingsam.angeljournal.owner.adminsettings.symptom.aggregation;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.AdminSymptomDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 증상 집계 로직을 담당하는 제네릭 집계기
 * Target별/Region별 집계의 공통 로직을 통합하여 중복 제거
 *
 * @param <T> 집계 결과 타입 (AdminSymptomTargetDataRes 또는 AdminSymptomRegionDataRes)
 */
public class SymptomAggregator<T> {

    private final Function<AggregationContext, T> resultBuilder;

    public SymptomAggregator(Function<AggregationContext, T> resultBuilder) {
        this.resultBuilder = resultBuilder;
    }

    /**
     * 성별 구분이 있는 집계 (남/여/계 3행 생성)
     *
     * @param groupKey 그룹 키 (학교급명 또는 지역명)
     * @param rawData 원본 데이터
     * @param emptyDataBuilder 빈 데이터 빌더 (특정 성별 데이터 없을 때 사용)
     * @param nationalSymptomCounts 전국 증상별 합계 (지역별 비율 계산용, null 가능)
     * @return 남/여/계 3행의 집계 결과
     */
    public List<T> aggregateByGender(
            String groupKey,
            List<AdminSymptomDiaryLogDto> rawData,
            Function<String, T> emptyDataBuilder,
            Map<String, Integer> nationalSymptomCounts
    ) {
        List<T> result = new ArrayList<>();

        // 성별로 그룹화
        Map<String, List<AdminSymptomDiaryLogDto>> byGender = rawData.stream()
                .collect(Collectors.groupingBy(
                        dto -> dto.getGender() != null ? dto.getGender() : "U"
                ));

        // M (남자) - 데이터 없으면 빈 행 생성
        if (byGender.containsKey("M")) {
            result.add(aggregate(groupKey, byGender.get("M"), "M", nationalSymptomCounts));
        } else {
            result.add(emptyDataBuilder.apply("M"));
        }

        // F (여자) - 데이터 없으면 빈 행 생성
        if (byGender.containsKey("F")) {
            result.add(aggregate(groupKey, byGender.get("F"), "F", nationalSymptomCounts));
        } else {
            result.add(emptyDataBuilder.apply("F"));
        }

        // 계 (전체)
        result.add(aggregate(groupKey, rawData, "계", nationalSymptomCounts));

        return result;
    }

    /**
     * 단일 그룹 집계 (성별 구분 없음)
     *
     * @param groupKey 그룹 키
     * @param data 집계할 데이터
     * @param gender 성별 (null 가능)
     * @param nationalSymptomCounts 전국 증상별 합계 (지역별 비율 계산용, null 가능)
     * @return 집계 결과 1개
     */
    public T aggregate(
            String groupKey,
            List<AdminSymptomDiaryLogDto> data,
            String gender,
            Map<String, Integer> nationalSymptomCounts
    ) {
        // 방문자 수 = distinct patient_oid count
        int visitorCount = calculateVisitorCount(data);

        // 증상별 횟수 집계
        Map<String, Integer> symptomCounts = aggregateSymptomCounts(data);

        // 횟수 합계
        int totalCount = symptomCounts.values().stream()
                .mapToInt(Integer::intValue)
                .sum();

        // 증상별 비율 계산 (해당 증상 횟수 / 그룹 전체 횟수 * 100)
        Map<String, Double> symptomRatios = calculateRatios(symptomCounts, totalCount);

        // 지역별 비율 계산 (지역 집계 시에만, nationalSymptomCounts가 null이 아닐 때)
        Map<String, Double> regionRatios = nationalSymptomCounts != null
                ? calculateRegionRatios(symptomCounts, nationalSymptomCounts)
                : null;

        // 증상 리스트 생성 (15개)
        List<SymptomDetailRes> symptoms = buildSymptomDetailList(symptomCounts, symptomRatios, regionRatios);

        // 컨텍스트 생성 및 결과 빌드
        AggregationContext context = AggregationContext.builder()
                .groupKey(groupKey)
                .gender(gender)
                .visitorCount(visitorCount)
                .totalCount(totalCount)
                .symptoms(symptoms)
                .build();

        return resultBuilder.apply(context);
    }

    /**
     * 방문자 수 계산 (중복 제거된 patient_oid 수)
     */
    private int calculateVisitorCount(List<AdminSymptomDiaryLogDto> data) {
        return (int) data.stream()
                .map(AdminSymptomDiaryLogDto::getPatientOid)
                .distinct()
                .count();
    }

    /**
     * 증상별 횟수 집계
     */
    private Map<String, Integer> aggregateSymptomCounts(List<AdminSymptomDiaryLogDto> data) {
        return data.stream()
                .collect(Collectors.groupingBy(
                        AdminSymptomDiaryLogDto::getSympCatcode,
                        Collectors.summingInt(AdminSymptomDiaryLogDto::getSymptomCount)
                ));
    }

    /**
     * 증상별 비율 계산 (소수점 1자리)
     * 비율 = (해당 증상 횟수 / 전체 횟수) * 100
     */
    private Map<String, Double> calculateRatios(Map<String, Integer> symptomCounts, int totalCount) {
        Map<String, Double> ratios = new HashMap<>();

        for (String symptom : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            int count = symptomCounts.getOrDefault(symptom, 0);
            ratios.put(symptom, calculateRatio(count, totalCount));
        }

        return ratios;
    }

    /**
     * 지역별 비율 계산 (소수점 1자리)
     * 비율 = (해당 지역 증상 횟수 / 전국 해당 증상 횟수) * 100
     */
    private Map<String, Double> calculateRegionRatios(
            Map<String, Integer> regionSymptomCounts,
            Map<String, Integer> nationalSymptomCounts
    ) {
        Map<String, Double> regionRatios = new HashMap<>();

        for (String symptom : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            int regionCount = regionSymptomCounts.getOrDefault(symptom, 0);
            int nationalCount = nationalSymptomCounts.getOrDefault(symptom, 0);
            regionRatios.put(symptom, calculateRatio(regionCount, nationalCount));
        }

        return regionRatios;
    }

    /**
     * 단일 비율 계산
     * (분자 / 분모) * 100, 소수점 1자리 반올림
     */
    private double calculateRatio(int numerator, int denominator) {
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
    private List<SymptomDetailRes> buildSymptomDetailList(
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
