package com.healingsam.angeljournal.owner.adminsettings.room.service;

import com.healingsam.angeljournal.owner.adminsettings.room.dto.req.AdminRoomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.*;
import com.healingsam.angeljournal.owner.adminsettings.room.mapper.AdminRoomMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

import static com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants.*;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class AdminRoomService {

    private final AdminRoomMapper adminRoomMapper;

    // HOSPITAL: 병원이송 컬럼 제거
    // private static final String HOSPITAL_CODE = "HOSPITAL";
    // private static final String HOSPITAL_NAME = "병원이송";

    /**
     * 보건실 이용현황 통계 조회
     *
     * @param request 검색 요청
     * @return 통계 데이터 (증상 카테고리, 데이터, 합계)
     */
    public AdminRoomSearchWrapperRes findRoomUsageStats(AdminRoomSearchReq request) {
        // 증상 카테고리 조회
        List<AdminRoomSymptomCategoryRes> symptomCategories = adminRoomMapper.selectSymptomCategories();

        // HOSPITAL: 병원이송 카테고리 동적 추가 제거
        // symptomCategories.add(AdminRoomSymptomCategoryRes.builder()
        //     .code(HOSPITAL_CODE)
        //     .codeValue(HOSPITAL_NAME)
        //     .build());

        // 대상별로 통계 생성 (대상별 성별 구분 통계)
        List<AdminRoomSearchRes> statisticsData = buildStatisticsData(request, symptomCategories);

        // 합계 행 생성 (전체 성별 합계)
        // gender 값에 따라 처리 방식 결정
        List<AdminRoomSearchRes> genderSummary = new ArrayList<>();

        String gender = request.getGender();
        if ("M".equals(gender)) {
            // gender: M → 남성만 필터링
            Map<String, Integer> maleStats = initializeSymptomStats(symptomCategories);

            // "M" 행들만 합산
            for (AdminRoomSearchRes searchRow : statisticsData) {
                if (GENDER_MALE.equals(searchRow.getGender())) {
                    searchRow.getSymptomStats().forEach((code, count) ->
                        maleStats.put(code, maleStats.getOrDefault(code, 0) + count)
                    );
                }
            }

            genderSummary.add(createSummaryRow("남성", maleStats));
        } else if ("F".equals(gender)) {
            // gender: F → 여성만 필터링
            Map<String, Integer> femaleStats = initializeSymptomStats(symptomCategories);

            // "F" 행들만 합산
            for (AdminRoomSearchRes searchRow : statisticsData) {
                if (GENDER_FEMALE.equals(searchRow.getGender())) {
                    searchRow.getSymptomStats().forEach((code, count) ->
                        femaleStats.put(code, femaleStats.getOrDefault(code, 0) + count)
                    );
                }
            }

            genderSummary.add(createSummaryRow("여성", femaleStats));
        } else {
            // gender: ALL → M, F, 계 모두 합산
            Map<String, Integer> maleStats = initializeSymptomStats(symptomCategories);
            Map<String, Integer> femaleStats = initializeSymptomStats(symptomCategories);
            Map<String, Integer> totalStats = initializeSymptomStats(symptomCategories);

            for (AdminRoomSearchRes searchRow : statisticsData) {
                if (GENDER_MALE.equals(searchRow.getGender())) {
                    searchRow.getSymptomStats().forEach((code, count) ->
                        maleStats.put(code, maleStats.getOrDefault(code, 0) + count)
                    );
                } else if (GENDER_FEMALE.equals(searchRow.getGender())) {
                    searchRow.getSymptomStats().forEach((code, count) ->
                        femaleStats.put(code, femaleStats.getOrDefault(code, 0) + count)
                    );
                } else if (GENDER_TOTAL.equals(searchRow.getGender())) {
                    searchRow.getSymptomStats().forEach((code, count) ->
                        totalStats.put(code, totalStats.getOrDefault(code, 0) + count)
                    );
                }
            }

            genderSummary.add(createSummaryRow(GENDER_MALE, maleStats));
            genderSummary.add(createSummaryRow(GENDER_FEMALE, femaleStats));
            genderSummary.add(createSummaryRow(GENDER_TOTAL, totalStats));
        }

        // 학교수, 학생수(성별) 조회
        Integer schoolCount = adminRoomMapper.selectSchoolCountByUsage(request);
        StudentCountByGenderRes studentCountByGender = adminRoomMapper.selectStudentCountByGender(
            request);

        Integer maleStudentCount =
            (studentCountByGender != null) ? studentCountByGender.getMaleCount() : 0;
        Integer femaleStudentCount =
            (studentCountByGender != null) ? studentCountByGender.getFemaleCount() : 0;

        // statisticsData를 targetType별로 그룹화하여 AdminRoomTargetGroupRes로 변환
        // (API 응답에서 대상별로 M/F/계 데이터를 그룹화)
        List<AdminRoomTargetGroupRes> groupedData = groupByTargetType(statisticsData,
            symptomCategories);

        // genderSummary를 AdminRoomGenderDataRes 리스트로 변환
        // gender가 M/F일 때는 M, F, 계만 포함 (기타 제외)
        List<AdminRoomGenderDataRes> convertedSummary = new ArrayList<>();
        for (AdminRoomSearchRes summaryRow : genderSummary) {
            // gender가 M/F이고 gender가 M, F, 계가 아니면 skip (기타 제외)
            if (request.isGenderSpecific() &&
                !GENDER_MALE.equals(summaryRow.getGender()) &&
                !GENDER_FEMALE.equals(summaryRow.getGender()) &&
                !GENDER_TOTAL.equals(summaryRow.getGender())) {
                continue;
            }
            convertedSummary.add(convertSearchResToGenderData(summaryRow, symptomCategories));
        }

        // 성별 미사용 이면 성별 데이터 삭제
        if (!request.getUseGender()) {
            for (AdminRoomTargetGroupRes groupedRow : groupedData) {
                groupedRow.setData(
                    groupedRow.getData().stream().filter(e -> e.getGender().equals("계")).toList());
            }

            convertedSummary = convertedSummary.stream().filter(e -> e.getGender().equals("계"))
                .collect(Collectors.toList());
        }

        return AdminRoomSearchWrapperRes.builder()
            .symptomCategories(symptomCategories)
            .data(groupedData)
            .summary(convertedSummary)
            .schoolCount(schoolCount)
            .maleStudentCount(maleStudentCount)
            .femaleStudentCount(femaleStudentCount)
            .useGender(request.getUseGender())
            .build();
    }

    /**
     * 대상별 통계 데이터 생성 (N+1 최적화)
     *
     * @param request           검색 요청
     * @param symptomCategories 증상 카테고리
     * @return 대상별 통계 행 리스트
     */
    private List<AdminRoomSearchRes> buildStatisticsData(
        AdminRoomSearchReq request,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        List<AdminRoomSearchRes> results = new ArrayList<>();

        // ===== N+1 최적화: 단일 쿼리로 모든 데이터 조회 =====
        List<AdminRoomDiaryLogDto> allRawData = adminRoomMapper.selectRoomUsageDataForAllTargets(
            request);

        // Target별로 그룹화 (한 행이 여러 Target에 속할 수 있음)
        Map<String, List<AdminRoomDiaryLogDto>> dataByTarget = new HashMap<>();
        for (String target : request.getTargets()) {
            dataByTarget.put(target, new ArrayList<>());
        }

        // 각 행을 소속된 모든 Target에 추가
        for (AdminRoomDiaryLogDto dto : allRawData) {
            for (String targetType : dto.getTargetTypes()) {
                if (dataByTarget.containsKey(targetType)) {
                    dataByTarget.get(targetType).add(dto);
                }
            }
        }

        // 요청 순서대로 집계 (기존 로직 그대로 재사용)
        String gender = request.getGender();
        for (String target : request.getTargets()) {
            List<AdminRoomDiaryLogDto> rawData = dataByTarget.get(target);

            // 데이터가 없어도 빈 데이터(모든 값 0)로 응답에 포함
            // gender 값에 따라 처리
//            if ("ALL".equals(gender)) {
//                // ALL 선택 시 → M, F, 계 모두 생성
//                results.addAll(aggregateByGender(target, rawData, symptomCategories));
//            } else if ("M".equals(gender)) {
//                // M 선택 시 → M만 생성
//                results.add(aggregateSingleGender(target, rawData, symptomCategories, GENDER_MALE));
//            } else if ("F".equals(gender)) {
//                // F 선택 시 → F만 생성
//                results.add(aggregateSingleGender(target, rawData, symptomCategories, GENDER_FEMALE));
//            }

            // 성별 사용/미사용 으로 변경
            results.addAll(aggregateByGender(target, rawData, symptomCategories));
        }

        return results;
    }

    /**
     * 단일 성별로 데이터 집계
     *
     * @param target            대상 구분
     * @param rawData           원본 데이터
     * @param symptomCategories 증상 카테고리
     * @param gender            성별 (M 또는 F)
     * @return 집계 결과
     */
    private AdminRoomSearchRes aggregateSingleGender(
        String target,
        List<AdminRoomDiaryLogDto> rawData,
        List<AdminRoomSymptomCategoryRes> symptomCategories,
        String gender) {

        String targetName = TARGET_NAME_MAP.get(target);

        // 성별로 필터링
        List<AdminRoomDiaryLogDto> filteredData = rawData.stream()
            .filter(data -> gender.equals(data.getGender()))
            .collect(Collectors.toList());

        return aggregateData(targetName, gender, filteredData, symptomCategories);
    }

    /**
     * 성별별로 데이터 집계하여 M/F/계 행 생성
     *
     * @param target            대상 구분
     * @param rawData           원본 데이터
     * @param symptomCategories 증상 카테고리
     * @return 성별별 집계 결과 (M, F, 계 행 포함)
     */
    private List<AdminRoomSearchRes> aggregateByGender(
        String target,
        List<AdminRoomDiaryLogDto> rawData,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        List<AdminRoomSearchRes> aggregationResults = new ArrayList<>();
        String targetName = TARGET_NAME_MAP.get(target);

        // 성별로 그룹화
        Map<String, List<AdminRoomDiaryLogDto>> groupedByGender = rawData.stream()
            .collect(Collectors.groupingBy(data -> {
                String gender = data.getGender();
                return gender != null ? gender : GENDER_UNKNOWN; // U: Unknown
            }));

        // M, F, 계 순서로 처리 (기타는 별도 행으로 추가하지 않고 계에만 포함)
        List<String> genderOrder = Arrays.asList(GENDER_MALE, GENDER_FEMALE);
        for (String gender : genderOrder) {
            // 데이터가 없으면 빈 리스트로 처리 (모든 값이 0으로 표시)
            List<AdminRoomDiaryLogDto> dataForGender = groupedByGender.getOrDefault(gender,
                new ArrayList<>());
            AdminRoomSearchRes aggregatedRow = aggregateData(
                targetName,
                gender,
                dataForGender,
                symptomCategories
            );
            aggregationResults.add(aggregatedRow);
        }

        // 소계 (모든 성별: M, F, 기타 포함)
        // rawData 전체를 사용하여 gender가 빈칸("")이거나 null인 경우도 포함
        // 기타 성별(gender="", "U" 등)은 별도 행으로 노출하지 않으며, 계 행에만 포함됨
        AdminRoomSearchRes totalRow = aggregateData(
            targetName,
            GENDER_TOTAL,
            rawData,  // M, F, U, "" 등 모든 성별 포함
            symptomCategories
        );
        aggregationResults.add(totalRow);

        return aggregationResults;
    }

    /**
     * 전체 합계로 집계 (성별 미사용)
     *
     * @param target            대상 구분
     * @param rawData           원본 데이터
     * @param symptomCategories 증상 카테고리
     * @return 집계 결과
     */
    private AdminRoomSearchRes aggregateTotal(
        String target,
        List<AdminRoomDiaryLogDto> rawData,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        return aggregateData(
            TARGET_NAME_MAP.get(target),
            GENDER_TOTAL,
            rawData,
            symptomCategories
        );
    }

    /**
     * 데이터를 증상 카테고리별로 집계
     *
     * @param targetName        대상명
     * @param gender            성별
     * @param data              집계할 데이터
     * @param symptomCategories 증상 카테고리
     * @return 집계된 행 데이터
     */
    private AdminRoomSearchRes aggregateData(
        String targetName,
        String gender,
        List<AdminRoomDiaryLogDto> data,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        Map<String, Integer> symptomStats = initializeSymptomStats(symptomCategories);

        // 데이터 집계
        // 주의: 한 diary_log가 증상(symptomStats)과 병원이송(hospitalTransfer)을 동시에 가질 수 있음
        //      → total은 증상 건수 + 병원이송 건수 (합산)
        for (AdminRoomDiaryLogDto row : data) {
            String sympCatcode = row.getSympCatcode();
            String hospitalTransfer = row.getHospitalTransfer();

            // HOSPITAL: 병원이송 집계 로직 제거
            // if (HOSPITAL_CODE.equals(hospitalTransfer)) {
            //     symptomStats.put(HOSPITAL_CODE, symptomStats.getOrDefault(HOSPITAL_CODE, 0) + 1);
            // }

            // 증상 카테고리 처리 (symptom_log의 symp_catcode)
            if (sympCatcode != null && symptomStats.containsKey(sympCatcode)) {
                symptomStats.put(sympCatcode, symptomStats.getOrDefault(sympCatcode, 0) + 1);
            }
        }

        // 계 (총 증상/병원이송 건수)
        // symptomStats에 각 증상별(A~P) 및 병원이송 건수가 카운팅됨
        // total = A~P 증상 건수 + 병원이송 건수 (모든 후속 조치의 합계)
        Integer total = symptomStats.values().stream()
            .reduce(0, Integer::sum);

        return AdminRoomSearchRes.builder()
            .targetType(targetName)
            .gender(gender)
            .symptomStats(symptomStats)
            .total(total)
            .build();
    }

    /**
     * AdminRoomSearchRes를 AdminRoomGenderDataRes로 변환 symptomStats Map(A~P, HOSPITAL)을 개별 필드로
     * flatten하여 API 응답 형식으로 변환
     *
     * @param searchRes         변환할 데이터 (내부용 DTO)
     * @param symptomCategories 증상 카테고리 (필드명 기준)
     * @return 변환된 데이터 (API 응답용 DTO)
     */
    private AdminRoomGenderDataRes convertSearchResToGenderData(
        AdminRoomSearchRes searchRes,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        AdminRoomGenderDataRes.AdminRoomGenderDataResBuilder builder = AdminRoomGenderDataRes.builder()
            .gender(searchRes.getGender())
            .total(searchRes.getTotal());

        // symptomStats를 개별 필드로 매핑
        for (AdminRoomSymptomCategoryRes category : symptomCategories) {
            String code = category.getCode();
            Integer count = searchRes.getSymptomStats().getOrDefault(code, 0);
            mapSymptomField(builder, code, count);
        }

        // HOSPITAL: 병원이송 필드 매핑 제거
        // Integer hospitalCount = searchRes.getSymptomStats().getOrDefault(HOSPITAL_CODE, 0);
        // mapSymptomField(builder, HOSPITAL_CODE, hospitalCount);

        return builder.build();
    }

    /**
     * symptom code를 AdminRoomGenderDataRes의 개별 필드에 매핑 내부용 DTO의 Map 형식(symptomStats)을 API 응답용 DTO의
     * 개별 필드(A, B, C, ..., HOSPITAL)로 변환
     *
     * @param builder AdminRoomGenderDataRes 빌더 (필드 설정용)
     * @param code    증상 코드 (A~P 또는 HOSPITAL)
     * @param count   해당 증상의 발생 건수
     */
    private void mapSymptomField(
        AdminRoomGenderDataRes.AdminRoomGenderDataResBuilder builder,
        String code,
        Integer count) {

        switch (code) {
            case "A" -> builder.A(count);
            case "B" -> builder.B(count);
            case "C" -> builder.C(count);
            case "D" -> builder.D(count);
            case "E" -> builder.E(count);
            case "F" -> builder.F(count);
            case "G" -> builder.G(count);
            case "H" -> builder.H(count);
            case "I" -> builder.I(count);
            case "J" -> builder.J(count);
            case "K" -> builder.K(count);
            case "L" -> builder.L(count);
            case "M" -> builder.M(count);
            case "N" -> builder.N(count);
            case "O" -> builder.O(count);
            case "P" -> builder.P(count);
            // HOSPITAL: 병원이송 매핑 제거
            // case HOSPITAL_CODE -> builder.HOSPITAL(count);
        }
    }

    /**
     * List<AdminRoomSearchRes>를 targetType별로 그룹화하여 AdminRoomTargetGroupRes 리스트로 변환 API 응답을 대상별(유치원,
     * 초등 등)로 구조화
     *
     * @param statisticsData    플랫한 통계 데이터 (targetType + gender별)
     * @param symptomCategories 증상 카테고리
     * @return targetType별로 그룹화된 API 응답 데이터
     */
    private List<AdminRoomTargetGroupRes> groupByTargetType(
        List<AdminRoomSearchRes> statisticsData,
        List<AdminRoomSymptomCategoryRes> symptomCategories) {

        // targetType 입력 순서대로 그룹화 (LinkedHashMap으로 순서 보장)
        Map<String, List<AdminRoomSearchRes>> groupedByTarget = new LinkedHashMap<>();

        for (AdminRoomSearchRes searchRow : statisticsData) {
            String targetType = searchRow.getTargetType();
            groupedByTarget.computeIfAbsent(targetType, k -> new ArrayList<>()).add(searchRow);
        }

        List<AdminRoomTargetGroupRes> result = new ArrayList<>();

        for (Map.Entry<String, List<AdminRoomSearchRes>> entry : groupedByTarget.entrySet()) {
            String targetType = entry.getKey();
            List<AdminRoomSearchRes> targetRows = entry.getValue();

            // 각 targetType의 rows를 AdminRoomGenderDataRes로 변환
            List<AdminRoomGenderDataRes> genderDataList = targetRows.stream()
                .map(searchRow -> convertSearchResToGenderData(searchRow, symptomCategories))
                .collect(Collectors.toList());

            result.add(AdminRoomTargetGroupRes.builder()
                .targetType(targetType)
                .data(genderDataList)
                .build());
        }

        return result;
    }

    /**
     * 합계 행 생성 헬퍼 메서드 중복되는 합계 행 생성 로직을 통합
     *
     * @param gender       성별 (M, F, 계 등)
     * @param symptomStats 증상별 통계 맵
     * @return AdminRoomSearchRes (합계 행)
     */
    private AdminRoomSearchRes createSummaryRow(String gender, Map<String, Integer> symptomStats) {
        return AdminRoomSearchRes.builder()
            .targetType("")
            .gender(gender)
            .symptomStats(symptomStats)
            .total(symptomStats.values().stream().reduce(0, Integer::sum))
            .build();
    }

    /**
     * 증상 통계 맵 초기화 헬퍼 메서드 모든 증상 카테고리(A~P) 및 HOSPITAL을 0으로 초기화 중복되는 초기화 로직을 통합하여 HOSPITAL 누락 방지
     *
     * @param symptomCategories 증상 카테고리 목록 (DB 조회 결과)
     * @return 초기화된 통계 맵 (모든 key: value = 0)
     */
    private Map<String, Integer> initializeSymptomStats(
        List<AdminRoomSymptomCategoryRes> symptomCategories) {
        Map<String, Integer> stats = new HashMap<>();
        for (AdminRoomSymptomCategoryRes category : symptomCategories) {
            stats.put(category.getCode(), 0);
        }
        // HOSPITAL: 병원이송 초기화 제거
        // stats.put(HOSPITAL_CODE, 0);
        return stats;
    }

}
