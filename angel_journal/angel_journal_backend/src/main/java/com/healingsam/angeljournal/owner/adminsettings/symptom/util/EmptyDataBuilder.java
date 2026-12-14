package com.healingsam.angeljournal.owner.adminsettings.symptom.util;

import com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;

import java.util.*;
import java.util.function.Function;

/**
 * 빈 증상 데이터 생성 유틸리티
 * Target별/Region별 빈 데이터 생성 로직을 통합하여 중복 제거
 *
 * @param <T> 생성할 데이터 타입 (AdminSymptomTargetDataRes 또는 AdminSymptomRegionDataRes)
 */
public class EmptyDataBuilder<T> {

    private final Function<EmptyDataSpec, T> dataBuilder;

    public EmptyDataBuilder(Function<EmptyDataSpec, T> dataBuilder) {
        this.dataBuilder = dataBuilder;
    }

    /**
     * 빈 데이터 생성 (성별 구분 여부에 따라 1개 또는 3개 행 생성)
     *
     * @param key         그룹 키 (학교급명 또는 지역명)
     * @param useGender   성별 구분 사용 여부
     * @param includeRegionRatios 지역별 비율 포함 여부 (Region 집계용)
     * @return 빈 데이터 리스트
     */
    public List<T> build(String key, Boolean useGender, boolean includeRegionRatios) {
        EmptySymptomMaps maps = createEmptySymptomMaps(includeRegionRatios);
        List<SymptomDetailRes> symptoms = buildSymptomDetailList(maps);

        if (Boolean.TRUE.equals(useGender)) {
            // 성별 구분 사용 시 남/여/계 3행 생성
            return Arrays.asList(
                    dataBuilder.apply(new EmptyDataSpec(key, "M", symptoms)),
                    dataBuilder.apply(new EmptyDataSpec(key, "F", symptoms)),
                    dataBuilder.apply(new EmptyDataSpec(key, "계", symptoms))
            );
        } else {
            // 성별 구분 미사용 시 전체 1행만
            return List.of(dataBuilder.apply(new EmptyDataSpec(key, null, symptoms)));
        }
    }

    /**
     * 단일 성별 빈 데이터 생성 (성별 그룹화 시 특정 성별 데이터가 없을 때)
     *
     * @param key         그룹 키
     * @param gender      성별 (M, F)
     * @param includeRegionRatios 지역별 비율 포함 여부
     * @return 빈 데이터 1개
     */
    public T buildSingleGender(String key, String gender, boolean includeRegionRatios) {
        EmptySymptomMaps maps = createEmptySymptomMaps(includeRegionRatios);
        List<SymptomDetailRes> symptoms = buildSymptomDetailList(maps);
        return dataBuilder.apply(new EmptyDataSpec(key, gender, symptoms));
    }

    /**
     * 빈 증상 Map 초기화
     * 모든 증상 코드에 대해 count=0, ratio=0.0으로 초기화
     *
     * @param includeRegionRatios 지역별 비율 Map 포함 여부
     * @return 초기화된 증상 Map 레코드
     */
    private EmptySymptomMaps createEmptySymptomMaps(boolean includeRegionRatios) {
        Map<String, Integer> counts = new HashMap<>();
        Map<String, Double> ratios = new HashMap<>();
        Map<String, Double> regionRatios = includeRegionRatios ? new HashMap<>() : null;

        for (String code : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            counts.put(code, 0);
            ratios.put(code, 0.0);
            if (includeRegionRatios) {
                regionRatios.put(code, 0.0);
            }
        }

        return new EmptySymptomMaps(counts, ratios, regionRatios);
    }

    /**
     * 증상 상세 리스트 생성 (15개 증상)
     *
     * @param maps 빈 증상 Map
     * @return 증상 리스트 (모든 값이 0)
     */
    private List<SymptomDetailRes> buildSymptomDetailList(EmptySymptomMaps maps) {
        List<SymptomDetailRes> symptoms = new ArrayList<>();

        for (String code : AdminStatisticsConstants.SYMPTOM_CODE_ORDER) {
            String name = AdminStatisticsConstants.SYMPTOM_NAME_MAP.get(code);
            Integer count = maps.counts().getOrDefault(code, 0);
            Double ratio = maps.ratios().getOrDefault(code, 0.0);
            Double regionRatio = maps.regionRatios() != null
                    ? maps.regionRatios().getOrDefault(code, 0.0)
                    : null;

            symptoms.add(SymptomDetailRes.of(code, name, count, ratio, regionRatio));
        }

        return symptoms;
    }

    /**
     * 빈 데이터 생성 명세
     * dataBuilder에 전달할 파라미터를 담는 레코드
     */
    public record EmptyDataSpec(
            String key,
            String gender,
            List<SymptomDetailRes> symptoms
    ) {}

    /**
     * 빈 증상 Map을 담는 레코드
     */
    private record EmptySymptomMaps(
            Map<String, Integer> counts,
            Map<String, Double> ratios,
            Map<String, Double> regionRatios
    ) {}
}
