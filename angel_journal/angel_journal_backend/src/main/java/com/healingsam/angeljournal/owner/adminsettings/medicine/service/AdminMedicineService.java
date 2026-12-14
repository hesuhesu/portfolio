package com.healingsam.angeljournal.owner.adminsettings.medicine.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.req.AdminMedicineSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineGenderDataRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineSearchRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineTargetGroupRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineTreatmentDto;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.MedicineUsageStudentCountRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.mapper.AdminMedicineMapper;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomTargetGroupRes;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.medicine.mapper.MedicineMapper;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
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
public class AdminMedicineService {

    private final AdminMedicineMapper adminMedicineMapper;
    private final MedicineMapper medicineMapper;
    private final MedicineService medicineService;
    private final AuthUtils authUtils;

    /**
     * 전국 약품별 이용현황 통계 조회
     *
     * @param request 검색 요청
     * @return 통계 데이터 (약품 투여 기록 기준)
     */
    public AdminMedicineSearchWrapperRes findMedicineUsageStats(AdminMedicineSearchReq request) {
        // 대상별로 통계 생성
        List<AdminMedicineSearchRes> statisticsData = buildStatisticsData(request);

        // 합계 행 생성 (전체 성별 합계)
        List<AdminMedicineSearchRes> genderSummary = new ArrayList<>();

        if (request.isGenderSpecific()) {
            // gender: M/F → 남/여/계 3개 행 생성
            Map<String, Integer> maleStats = new HashMap<>();
            Map<String, Integer> femaleStats = new HashMap<>();
            int totalStudentCount = 0;
            int totalUsageCount = 0;

            // 각 대상별로 M, F, 계 행을 분리하여 처리
            Map<String, Map<String, AdminMedicineSearchRes>> groupedByTarget = new LinkedHashMap<>();
            for (AdminMedicineSearchRes searchRow : statisticsData) {
                groupedByTarget
                    .computeIfAbsent(searchRow.getTargetType(), k -> new LinkedHashMap<>())
                    .put(searchRow.getGender(), searchRow);
            }

            // 각 targetType별로 M/F/계를 처리하여 계 값 추출
            for (Map<String, AdminMedicineSearchRes> genderMap : groupedByTarget.values()) {
                AdminMedicineSearchRes maleRow = genderMap.get(GENDER_MALE);
                AdminMedicineSearchRes femaleRow = genderMap.get(GENDER_FEMALE);
                AdminMedicineSearchRes totalRow = genderMap.get(GENDER_TOTAL);

                // M 합산
                if (maleRow != null) {
                    maleStats.put("total",
                        maleStats.getOrDefault("total", 0) + maleRow.getStudentCount());
                    maleStats.put("usage",
                        maleStats.getOrDefault("usage", 0) + maleRow.getUsageCount());
                }

                // F 합산
                if (femaleRow != null) {
                    femaleStats.put("total",
                        femaleStats.getOrDefault("total", 0) + femaleRow.getStudentCount());
                    femaleStats.put("usage",
                        femaleStats.getOrDefault("usage", 0) + femaleRow.getUsageCount());
                }

                // 계: 각 대상의 "계" 행 합산 (M + F + 기타 모두 포함)
                if (totalRow != null) {
                    totalStudentCount += totalRow.getStudentCount();
                    totalUsageCount += totalRow.getUsageCount();
                }
            }

            // M 합계 추가
            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_MALE)
                .studentCount(maleStats.getOrDefault("total", 0))
                .usageCount(maleStats.getOrDefault("usage", 0))
                .build());

            // F 합계 추가
            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_FEMALE)
                .studentCount(femaleStats.getOrDefault("total", 0))
                .usageCount(femaleStats.getOrDefault("usage", 0))
                .build());

            // 계: 각 대상의 "계" 행들을 모두 합산 (기타 성별 포함)
            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_TOTAL)
                .studentCount(totalStudentCount)
                .usageCount(totalUsageCount)
                .build());
        } else {
            // gender: ALL → M, F, 계 모두 합산
            Map<String, Integer> maleStats = new HashMap<>();
            Map<String, Integer> femaleStats = new HashMap<>();
            int totalStudentCount = 0;
            int totalUsageCount = 0;

            // 각 대상별로 M, F, 계를 분리하여 처리
            Map<String, Map<String, AdminMedicineSearchRes>> groupedByTarget = new LinkedHashMap<>();
            for (AdminMedicineSearchRes searchRow : statisticsData) {
                groupedByTarget
                    .computeIfAbsent(searchRow.getTargetType(), k -> new LinkedHashMap<>())
                    .put(searchRow.getGender(), searchRow);
            }

            // 각 targetType별로 M/F/계를 처리하여 계 값 추출
            for (Map<String, AdminMedicineSearchRes> genderMap : groupedByTarget.values()) {
                AdminMedicineSearchRes maleRow = genderMap.get(GENDER_MALE);
                AdminMedicineSearchRes femaleRow = genderMap.get(GENDER_FEMALE);
                AdminMedicineSearchRes totalRow = genderMap.get(GENDER_TOTAL);

                // M 합산
                if (maleRow != null) {
                    maleStats.put("total",
                        maleStats.getOrDefault("total", 0) + maleRow.getStudentCount());
                    maleStats.put("usage",
                        maleStats.getOrDefault("usage", 0) + maleRow.getUsageCount());
                }

                // F 합산
                if (femaleRow != null) {
                    femaleStats.put("total",
                        femaleStats.getOrDefault("total", 0) + femaleRow.getStudentCount());
                    femaleStats.put("usage",
                        femaleStats.getOrDefault("usage", 0) + femaleRow.getUsageCount());
                }

                // 계: 각 대상의 "계" 행 합산 (M + F + 기타 모두 포함)
                if (totalRow != null) {
                    totalStudentCount += totalRow.getStudentCount();
                    totalUsageCount += totalRow.getUsageCount();
                }
            }

            // M, F, 계 모두 추가
            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_MALE)
                .studentCount(maleStats.getOrDefault("total", 0))
                .usageCount(maleStats.getOrDefault("usage", 0))
                .build());

            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_FEMALE)
                .studentCount(femaleStats.getOrDefault("total", 0))
                .usageCount(femaleStats.getOrDefault("usage", 0))
                .build());

            genderSummary.add(AdminMedicineSearchRes.builder()
                .gender(GENDER_TOTAL)
                .studentCount(totalStudentCount)
                .usageCount(totalUsageCount)
                .build());
        }

        // 학교수, 학생수(성별) 조회
        Integer schoolCount = adminMedicineMapper.selectSchoolCountByMedicineUsage(request);
        MedicineUsageStudentCountRes studentCountByGender = adminMedicineMapper.selectStudentCountByGenderForMedicine(
            request);

        Integer maleStudentCount =
            (studentCountByGender != null) ? studentCountByGender.getMaleCount() : 0;
        Integer femaleStudentCount =
            (studentCountByGender != null) ? studentCountByGender.getFemaleCount() : 0;

        // statisticsData를 targetType별로 그룹화
        List<AdminMedicineTargetGroupRes> groupedData = groupByTargetType(statisticsData);

        // genderSummary를 AdminMedicineGenderDataRes로 변환
        List<AdminMedicineGenderDataRes> convertedSummary = new ArrayList<>();
        for (AdminMedicineSearchRes summaryRow : genderSummary) {
            convertedSummary.add(AdminMedicineGenderDataRes.builder()
                .gender(summaryRow.getGender())
                .studentCount(summaryRow.getStudentCount())
                .usageCount(summaryRow.getUsageCount())
                .build());
        }

        // 성별 사용 구분에 따라 데이터 필터링
        // 성별 미사용 이면 성별 데이터 삭제
        if (!request.getUseGender()) {
            for (AdminMedicineTargetGroupRes groupedRow : groupedData) {
                groupedRow.setData(
                    groupedRow.getData().stream().filter(e -> e.getGender().equals("계")).toList());
            }

            convertedSummary = convertedSummary.stream().filter(e -> e.getGender().equals("계"))
                .collect(Collectors.toList());
        }

        return AdminMedicineSearchWrapperRes.builder()
            .data(groupedData)
            .summary(convertedSummary)
            .schoolCount(schoolCount)
            .maleStudentCount(maleStudentCount)
            .femaleStudentCount(femaleStudentCount)
            .useGender(request.getUseGender())
            .build();
    }

    /**
     * 대상별 통계 데이터 생성
     *
     * @param request 검색 요청
     * @return 대상별 통계 행 리스트
     */
    private List<AdminMedicineSearchRes> buildStatisticsData(AdminMedicineSearchReq request) {
        List<AdminMedicineSearchRes> results = new ArrayList<>();

        // 요청한 대상 순서대로 처리
        String gender = request.getGender();
        for (String target : request.getTargets()) {
            // 데이터 조회
            List<AdminMedicineTreatmentDto> rawData = adminMedicineMapper.selectMedicineUsageByTarget(
                request, target);

            if (rawData.isEmpty()) {
                continue;
            }

//            // gender 값에 따라 처리
//            if ("ALL".equals(gender)) {
//                // ALL 선택 시 → M, F, 계 모두 생성
//                results.addAll(aggregateByGender(target, rawData));
//            } else if ("M".equals(gender)) {
//                // M 선택 시 → M만 생성
//                results.add(aggregateSingleGender(target, rawData, GENDER_MALE));
//            } else if ("F".equals(gender)) {
//                // F 선택 시 → F만 생성
//                results.add(aggregateSingleGender(target, rawData, GENDER_FEMALE));
//            }

            results.addAll(aggregateByGender(target, rawData));
        }

        return results;
    }

    /**
     * 단일 성별로 데이터 집계
     *
     * @param target  대상 구분
     * @param rawData 원본 데이터
     * @param gender  성별 (M 또는 F)
     * @return 집계 결과
     */
    private AdminMedicineSearchRes aggregateSingleGender(
        String target,
        List<AdminMedicineTreatmentDto> rawData,
        String gender) {

        String targetName = TARGET_NAME_MAP.get(target);

        // 성별로 필터링
        List<AdminMedicineTreatmentDto> filteredData = rawData.stream()
            .filter(data -> gender.equals(data.getGender()))
            .collect(Collectors.toList());

        return aggregateData(targetName, gender, filteredData);
    }

    /**
     * 성별별로 데이터 집계하여 M/F/계 행 생성
     *
     * @param target  대상 구분
     * @param rawData 원본 데이터
     * @return 성별별 집계 결과 (M, F, 계 행 포함)
     */
    private List<AdminMedicineSearchRes> aggregateByGender(
        String target,
        List<AdminMedicineTreatmentDto> rawData) {

        List<AdminMedicineSearchRes> aggregationResults = new ArrayList<>();
        String targetName = TARGET_NAME_MAP.get(target);

        // 성별로 그룹화
        Map<String, List<AdminMedicineTreatmentDto>> groupedByGender = rawData.stream()
            .collect(Collectors.groupingBy(data -> {
                String gender = data.getGender();
                return gender != null ? gender : GENDER_UNKNOWN;
            }));

        // M, F 순서로 처리
        List<String> genderOrder = Arrays.asList(GENDER_MALE, GENDER_FEMALE);
        for (String gender : genderOrder) {
            List<AdminMedicineTreatmentDto> dataForGender = groupedByGender.getOrDefault(gender,
                new ArrayList<>());
            AdminMedicineSearchRes aggregatedRow = aggregateData(targetName, gender, dataForGender);
            aggregationResults.add(aggregatedRow);
        }

        // 소계 (모든 성별 포함)
        AdminMedicineSearchRes totalRow = aggregateData(targetName, GENDER_TOTAL, rawData);
        aggregationResults.add(totalRow);

        return aggregationResults;
    }

    /**
     * 전체 합계로 집계 (성별 미사용)
     *
     * @param target  대상 구분
     * @param rawData 원본 데이터
     * @return 집계 결과
     */
    private AdminMedicineSearchRes aggregateTotal(String target,
        List<AdminMedicineTreatmentDto> rawData) {
        return aggregateData(TARGET_NAME_MAP.get(target), GENDER_TOTAL, rawData);
    }

    /**
     * 데이터 집계 - 학생 수: 고유 환자(patient_oid) 개수 - 사용 횟수: treatment_log 합계
     *
     * @param targetName 대상명
     * @param gender     성별
     * @param data       집계할 데이터
     * @return 집계된 행 데이터
     */
    private AdminMedicineSearchRes aggregateData(
        String targetName,
        String gender,
        List<AdminMedicineTreatmentDto> data) {

        // 고유 환자 수 = distinct patient_oid count
        long studentCount = data.stream()
            .map(AdminMedicineTreatmentDto::getPatientOid)
            .distinct()
            .count();

        // 사용 횟수 = treatment_log 합계
        Integer usageCount = data.stream()
            .mapToInt(AdminMedicineTreatmentDto::getTreatmentCount)
            .sum();

        return AdminMedicineSearchRes.builder()
            .targetType(targetName)
            .gender(gender)
            .studentCount((int) studentCount)
            .usageCount(usageCount)
            .build();
    }

    /**
     * List<AdminMedicineSearchRes>를 targetType별로 그룹화하여 AdminMedicineTargetGroupRes 리스트로 변환
     *
     * @param statisticsData 플랫한 통계 데이터 (targetType + gender별)
     * @return targetType별로 그룹화된 API 응답 데이터
     */
    private List<AdminMedicineTargetGroupRes> groupByTargetType(
        List<AdminMedicineSearchRes> statisticsData) {
        // targetType 입력 순서대로 그룹화 (LinkedHashMap으로 순서 보장)
        Map<String, List<AdminMedicineSearchRes>> groupedByTarget = new LinkedHashMap<>();

        for (AdminMedicineSearchRes searchRow : statisticsData) {
            String targetType = searchRow.getTargetType();
            groupedByTarget.computeIfAbsent(targetType, k -> new ArrayList<>()).add(searchRow);
        }

        List<AdminMedicineTargetGroupRes> result = new ArrayList<>();

        for (Map.Entry<String, List<AdminMedicineSearchRes>> entry : groupedByTarget.entrySet()) {
            String targetType = entry.getKey();
            List<AdminMedicineSearchRes> targetRows = entry.getValue();

            // 각 targetType의 rows를 AdminMedicineGenderDataRes로 변환
            List<AdminMedicineGenderDataRes> genderDataList = targetRows.stream()
                .map(searchRow -> AdminMedicineGenderDataRes.builder()
                    .gender(searchRow.getGender())
                    .studentCount(searchRow.getStudentCount())
                    .usageCount(searchRow.getUsageCount())
                    .build())
                .collect(Collectors.toList());

            result.add(AdminMedicineTargetGroupRes.builder()
                .targetType(targetType)
                .data(genderDataList)
                .build());
        }

        return result;
    }

    @Transactional
    public void saveBaseMedicine() {
        AuthenticationObject ao = authUtils.getPrincipal();

        List<Integer> oidList = medicineMapper.noMedicineSchoolList();

        oidList.forEach(e -> {
            medicineService.saveBaseMedicine(e, ao.getMember().getOid());
        });
    }
}
