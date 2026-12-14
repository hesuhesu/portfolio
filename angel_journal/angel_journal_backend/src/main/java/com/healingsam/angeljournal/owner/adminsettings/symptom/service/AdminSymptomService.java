package com.healingsam.angeljournal.owner.adminsettings.symptom.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.AdminSymptomDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByRegionReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByTargetCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.DateOrderable;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomRegionDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTargetDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTop10Res;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomUsageStudentCountRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.mapper.AdminSymptomMapper;
import com.healingsam.angeljournal.owner.adminsettings.symptom.util.EmptyDataBuilder;
import com.healingsam.angeljournal.owner.adminsettings.symptom.aggregation.SymptomAggregator;
import com.healingsam.angeljournal.owner.adminsettings.symptom.aggregation.SummaryCalculator;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.symptom.mapper.SymptomMapper;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminSymptomService {

    private final AdminSymptomMapper adminSymptomMapper;

    /**
     * 전체 학교급 목록 (자동으로 모든 대상 조회)
     */
    private static final List<String> ALL_TARGETS = Arrays.asList("K", "E", "M", "H", "SPECIAL",
        "TOCARE", "W", "C");

    /**
     * 학교급별 빈 데이터 빌더 DTO의 static factory method (forEmpty) 사용
     */
    private final EmptyDataBuilder<AdminSymptomTargetDataRes> targetEmptyDataBuilder = new EmptyDataBuilder<>(
        spec -> AdminSymptomTargetDataRes.forEmpty(spec.key(), spec.gender(), spec.symptoms())
    );

    /**
     * 지역별 빈 데이터 빌더 DTO의 static factory method (forEmpty) 사용
     */
    private final EmptyDataBuilder<AdminSymptomRegionDataRes> regionEmptyDataBuilder = new EmptyDataBuilder<>(
        spec -> AdminSymptomRegionDataRes.forEmpty(spec.key(), spec.gender(), spec.symptoms())
    );

    /**
     * 학교급별 증상 집계기 DTO의 static factory method (fromAggregation) 사용
     */
    private final SymptomAggregator<AdminSymptomTargetDataRes> targetAggregator = new SymptomAggregator<>(
        context -> AdminSymptomTargetDataRes.fromAggregation(
            context.getGroupKey(),
            context.getGender(),
            context.getVisitorCount(),
            context.getTotalCount(),
            context.getSymptoms()
        )
    );

    /**
     * 지역별 증상 집계기 DTO의 static factory method (fromAggregation) 사용
     */
    private final SymptomAggregator<AdminSymptomRegionDataRes> regionAggregator = new SymptomAggregator<>(
        context -> AdminSymptomRegionDataRes.fromAggregation(
            context.getGroupKey(),
            context.getGender(),
            context.getVisitorCount(),
            context.getTotalCount(),
            context.getSymptoms()
        )
    );
    private final AuthUtils authUtils;
    private final SymptomMapper symptomMapper;
    private final SymptomService symptomService;

    /**
     * 증상별 집계 통계 조회
     */
    public AdminSymptomSearchWrapperRes findSymptomUsageStats(AdminSymptomSearchReq request) {
        // 1. 테이블1: 학교급별 증상 집계
        List<AdminSymptomTargetDataRes> byTarget = buildTargetStatistics(request);

        // 2. 테이블1 합계 계산
        AdminSymptomTargetDataRes byTargetSummary = SummaryCalculator.calculateTargetSummary(
            byTarget);

        // 3. 테이블2: 지역별 증상 집계
        List<AdminSymptomRegionDataRes> byRegion = buildRegionStatistics(request);

        // 4. 테이블2 합계 계산
        AdminSymptomRegionDataRes byRegionSummary = SummaryCalculator.calculateRegionSummary(
            byRegion);

        // 5. 학교수, 학생수 조회
        Integer schoolCount = adminSymptomMapper.selectSchoolCountBySymptomUsage(request);
        SymptomUsageStudentCountRes studentCount = adminSymptomMapper.selectStudentCountByGenderForSymptom(
            request);

        return AdminSymptomSearchWrapperRes.builder()
            .byTarget(byTarget)
            .byTargetSummary(byTargetSummary)
            .byRegion(byRegion)
            .byRegionSummary(byRegionSummary)
            .schoolCount(schoolCount)
            .maleStudentCount(studentCount != null ? studentCount.getMaleCount() : 0)
            .femaleStudentCount(studentCount != null ? studentCount.getFemaleCount() : 0)
            .build();
    }

    /**
     * 테이블1: 학교급별 증상 집계 생성
     */
    private List<AdminSymptomTargetDataRes> buildTargetStatistics(AdminSymptomSearchReq request) {
        List<AdminSymptomTargetDataRes> result = new ArrayList<>();

        for (String target : ALL_TARGETS) {
            // 대상별 데이터 조회
            List<AdminSymptomDiaryLogDto> rawData = adminSymptomMapper.selectSymptomUsageByTarget(
                request, target);
            String targetTypeName = AdminStatisticsConstants.TARGET_NAME_MAP.getOrDefault(target,
                target);

            if (rawData.isEmpty()) {
                // 데이터가 없어도 빈 행 추가 (count=0, ratio=0.0)
                result.addAll(
                    targetEmptyDataBuilder.build(targetTypeName, request.getUseGender(), false));
                continue;
            }

            // 성별 구분 여부에 따라 처리
            if (Boolean.TRUE.equals(request.getUseGender())) {
                // 남/여/계 3행 생성
                result.addAll(targetAggregator.aggregateByGender(
                    targetTypeName,
                    rawData,
                    gender -> targetEmptyDataBuilder.buildSingleGender(targetTypeName, gender,
                        false),
                    null // nationalSymptomCounts는 학교급별 집계에서 사용 안 함
                ));
            } else {
                // 전체 1행만 생성
                result.add(targetAggregator.aggregate(targetTypeName, rawData, null, null));
            }
        }

        return result;
    }


    /**
     * 테이블2: 지역별 증상 집계 생성
     */
    private List<AdminSymptomRegionDataRes> buildRegionStatistics(AdminSymptomSearchReq request) {
        // 지역별 데이터 조회
        List<AdminSymptomDiaryLogDto> rawData = adminSymptomMapper.selectSymptomUsageByRegion(
            request);

        if (rawData.isEmpty()) {
            // 특정 지역 필터링 시 데이터가 없어도 빈 행 추가
            if (request.getRegion() != null && !request.getRegion().equals("ALL")) {
                return regionEmptyDataBuilder.build(request.getRegion(), request.getUseGender(),
                    true);
            }
            return Collections.emptyList();
        }

        List<AdminSymptomRegionDataRes> result = new ArrayList<>();

        // 전국 증상별 합계 계산 (지역별비율 계산용)
        Map<String, Integer> nationalSymptomCounts = rawData.stream()
            .collect(Collectors.groupingBy(
                AdminSymptomDiaryLogDto::getSympCatcode,
                Collectors.summingInt(AdminSymptomDiaryLogDto::getSymptomCount)
            ));

        // 지역별로 그룹화
        Map<String, List<AdminSymptomDiaryLogDto>> byRegion = rawData.stream()
            .collect(Collectors.groupingBy(AdminSymptomDiaryLogDto::getRegion));

        for (Map.Entry<String, List<AdminSymptomDiaryLogDto>> entry : byRegion.entrySet()) {
            String region = entry.getKey();
            List<AdminSymptomDiaryLogDto> regionData = entry.getValue();

            // 성별 구분 여부에 따라 처리
            if (Boolean.TRUE.equals(request.getUseGender())) {
                // 남/여/계 3행 생성
                result.addAll(regionAggregator.aggregateByGender(
                    region,
                    regionData,
                    gender -> regionEmptyDataBuilder.buildSingleGender(region, gender, true),
                    nationalSymptomCounts
                ));
            } else {
                // 전체 1행만 생성
                result.add(
                    regionAggregator.aggregate(region, regionData, null, nationalSymptomCounts));
            }
        }

        return result;
    }


    /**
     * 특정 학교급 + 특정 카테고리 내 상세 증상 Top 10 조회
     */
    public List<AdminSymptomTop10Res> findTop10ByTargetCategory(
        AdminSymptomTop10ByTargetCategoryReq request) {
        return findTop10Generic(request, adminSymptomMapper::selectTop10ByTargetCategory);
    }

    /**
     * 전체 학교급 + 특정 카테고리 내 상세 증상 Top 10 조회
     */
    public List<AdminSymptomTop10Res> findTop10ByCategory(AdminSymptomTop10ByCategoryReq request) {
        return findTop10Generic(request, adminSymptomMapper::selectTop10ByCategory);
    }

    /**
     * 특정 지역 내 상세 증상 Top 10 조회
     */
    public List<AdminSymptomTop10Res> findTop10ByRegion(AdminSymptomTop10ByRegionReq request) {
        return findTop10Generic(request, adminSymptomMapper::selectTop10ByRegion);
    }

    /**
     * Top 10 비율 계산 각 상세 증상의 비율 = (증상 횟수 / 전체 증상 횟수 합계) * 100
     */
    private List<AdminSymptomTop10Res> calculateTop10Ratios(List<AdminSymptomTop10Res> rawData) {
        if (rawData == null || rawData.isEmpty()) {
            return Collections.emptyList();
        }

        // 전체 증상 횟수 합계 계산
        int totalCount = rawData.stream()
            .mapToInt(AdminSymptomTop10Res::getCount)
            .sum();

        // 각 증상의 비율 계산
        for (AdminSymptomTop10Res data : rawData) {
            if (totalCount > 0) {
                double ratio = BigDecimal.valueOf(data.getCount())
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(totalCount), 1, RoundingMode.HALF_UP)
                    .doubleValue();
                data.setRatio(ratio);
            } else {
                data.setRatio(0.0);
            }
        }

        return rawData;
    }

    /**
     * Top 10 조회 제네릭 메서드 날짜 정렬 후 Mapper 호출, 비율 계산까지 처리
     *
     * @param request        요청 객체 (DateOrderable 인터페이스를 구현한 타입)
     * @param mapperFunction Mapper 메서드 참조 (Function)
     * @param <T>            DateOrderable 인터페이스를 구현한 요청 타입
     * @return Top 10 결과 리스트 (비율 계산 완료)
     */
    private <T extends DateOrderable> List<AdminSymptomTop10Res> findTop10Generic(
        T request,
        java.util.function.Function<T, List<AdminSymptomTop10Res>> mapperFunction
    ) {
        // 날짜 순서 자동 정렬 (다형성 사용)
        request.setDateOrder();

        // Mapper에서 횟수만 조회
        List<AdminSymptomTop10Res> rawData = mapperFunction.apply(request);

        // 비율 계산
        return calculateTop10Ratios(rawData);
    }

    @Transactional
    public void saveBaseSymptom() {
        AuthenticationObject ao = authUtils.getPrincipal();

        List<Integer> oidList = symptomMapper.noSymptomSchoolList();

        oidList.forEach(symptomService::saveBaseSymptom);
    }
}
