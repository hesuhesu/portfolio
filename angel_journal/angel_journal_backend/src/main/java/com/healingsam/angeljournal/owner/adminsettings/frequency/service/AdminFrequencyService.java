package com.healingsam.angeljournal.owner.adminsettings.frequency.service;

import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.AdminFrequencyDiaryLogDto;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.req.AdminFrequencySearchReq;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.*;
import com.healingsam.angeljournal.owner.adminsettings.frequency.mapper.AdminFrequencyMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

import static com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants.*;

/**
 * 다빈도 약품현황 Service
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AdminFrequencyService {

    private final AdminFrequencyMapper adminFrequencyMapper;

    /**
     * 다빈도 약품현황 조회
     *
     * @param request 검색 조건
     * @return 약품 사용 통계
     */
    public AdminFrequencySearchWrapperRes findMedicineUsageStats(AdminFrequencySearchReq request) {
        log.info("다빈도 약품현황 조회 시작 - targets: {}, gender: {}, 기간: {} ~ {}",
                request.getTargets(), request.getGender(), request.getStartDate(), request.getEndDate());

        // 1. 각 대상별로 약품 사용 데이터 조회
        Map<String, Map<String, Map<String, Integer>>> medicineData = new HashMap<>();
        for (String target : request.getTargets()) {
            List<AdminFrequencyDiaryLogDto> targetData = adminFrequencyMapper.selectMedicineUsageByTarget(request, target);
            processTargetData(medicineData, targetData, target);
        }

        // 2. 약품별 데이터 변환
        List<AdminFrequencyMedicineDataRes> medicines = buildMedicineDataList(medicineData, request.getGender());

        // 3. 전체 합계 계산
        List<AdminFrequencyGenderDataRes> summary = calculateSummary(medicines, request.getGender());

        // 4. 학교 수 조회
        Integer schoolCount = adminFrequencyMapper.selectSchoolCountByUsage(request);

        // 5. 학생 수 조회
        StudentCountByGenderRes studentCount = adminFrequencyMapper.selectStudentCountByGender(request);

        log.info("다빈도 약품현황 조회 완료 - 약품 수: {}, 학교 수: {}", medicines.size(), schoolCount);

        // 성별 사용 여부에 따라 데이터 필터링
        if (!request.getUseGender()) {
            for (AdminFrequencyMedicineDataRes med : medicines) {

                med.setData(med.getData().stream()
                    .filter(e -> !e.getGender().equals("M") && !e.getGender().equals("F"))
                    .toList());
            }

            summary = summary.stream()
                .filter(e -> !e.getGender().equals("M") && !e.getGender().equals("F")).toList();
        }

        return AdminFrequencySearchWrapperRes.builder()
            .medicines(medicines)
            .summary(summary)
            .schoolCount(schoolCount)
            .maleStudentCount(studentCount != null ? studentCount.getMaleCount() : 0)
            .femaleStudentCount(studentCount != null ? studentCount.getFemaleCount() : 0)
            .useGender(request.getUseGender())
            .build();
    }

    /**
     * 대상별 데이터 처리
     *
     * @param medicineData 약품 데이터 맵 (약품명 -> 성별 -> 학교급 -> 횟수)
     * @param targetData   대상별 조회 결과
     * @param target       대상 (K, E, M, H)
     */
    private void processTargetData(
            Map<String, Map<String, Map<String, Integer>>> medicineData,
            List<AdminFrequencyDiaryLogDto> targetData,
            String target
    ) {
        for (AdminFrequencyDiaryLogDto dto : targetData) {
            String drugName = dto.getDrugName();
            String gender = dto.getGender();
            Integer cnt = dto.getCnt();

            // 기타 성별(U, null)은 "기타"로 처리
            if (gender == null || gender.isBlank() || "U".equals(gender)) {
                gender = "기타";
            }

            medicineData
                    .computeIfAbsent(drugName, k -> new HashMap<>())
                    .computeIfAbsent(gender, k -> new HashMap<>())
                    .put(target, cnt);
        }
    }

    /**
     * 약품별 데이터 리스트 생성
     *
     * @param medicineData 약품 데이터 맵
     * @param gender       성별 (M, F, ALL)
     * @return 약품별 데이터 리스트
     */
    private List<AdminFrequencyMedicineDataRes> buildMedicineDataList(
            Map<String, Map<String, Map<String, Integer>>> medicineData,
            String gender
    ) {
        return medicineData.entrySet().stream()
                .map(entry -> {
                    String drugName = entry.getKey();
                    Map<String, Map<String, Integer>> genderData = entry.getValue();

                    List<AdminFrequencyGenderDataRes> data;
//                    if ("ALL".equals(gender)) {
//                        // ALL 선택 시 → M, F, 계 모두 생성
//                        data = buildGenderDataWithSeparation(genderData);
//                    } else if ("M".equals(gender)) {
//                        // M 선택 시 → M만 생성
//                        data = buildSingleGenderData(genderData, GENDER_MALE);
//                    } else if ("F".equals(gender)) {
//                        // F 선택 시 → F만 생성
//                        data = buildSingleGenderData(genderData, GENDER_FEMALE);
//                    } else {
//                        // 기본값 (ALL)
//                        data = buildGenderDataWithSeparation(genderData);
//                    }

                    // 성별 사용/미사용 으로 변경
                    data = buildGenderDataWithSeparation(genderData);


                    return AdminFrequencyMedicineDataRes.builder()
                            .drugName(drugName)
                            .data(data)
                            .build();
                })
                .sorted(Comparator.comparing(AdminFrequencyMedicineDataRes::getDrugName))
                .collect(Collectors.toList());
    }

    /**
     * 성별 구분하여 데이터 생성 (M, F, 계)
     *
     * @param genderData 성별별 데이터 (성별 -> 학교급 -> 횟수)
     * @return 성별별 데이터 리스트 (M, F, 계)
     */
    private List<AdminFrequencyGenderDataRes> buildGenderDataWithSeparation(
            Map<String, Map<String, Integer>> genderData
    ) {
        List<AdminFrequencyGenderDataRes> result = new ArrayList<>();

        // M, F, 계 순서로 생성
        AdminFrequencyGenderDataRes maleData = buildGenderRow(genderData, "M");
        AdminFrequencyGenderDataRes femaleData = buildGenderRow(genderData, "F");
        AdminFrequencyGenderDataRes etcData = buildGenderRow(genderData, "기타");

        // 계 = M + F + 기타
        AdminFrequencyGenderDataRes totalData = AdminFrequencyGenderDataRes.builder()
                .gender("계")
                .K((maleData.getK() != null ? maleData.getK() : 0) +
                        (femaleData.getK() != null ? femaleData.getK() : 0) +
                        (etcData.getK() != null ? etcData.getK() : 0))
                .E((maleData.getE() != null ? maleData.getE() : 0) +
                        (femaleData.getE() != null ? femaleData.getE() : 0) +
                        (etcData.getE() != null ? etcData.getE() : 0))
                .M((maleData.getM() != null ? maleData.getM() : 0) +
                        (femaleData.getM() != null ? femaleData.getM() : 0) +
                        (etcData.getM() != null ? etcData.getM() : 0))
                .H((maleData.getH() != null ? maleData.getH() : 0) +
                        (femaleData.getH() != null ? femaleData.getH() : 0) +
                        (etcData.getH() != null ? etcData.getH() : 0))
                .build();
        totalData.calculateTotal();

        result.add(maleData);
        result.add(femaleData);
        result.add(totalData);

        return result;
    }

    /**
     * 단일 성별 데이터 생성
     *
     * @param genderData 성별별 데이터
     * @param gender 성별 (M 또는 F)
     * @return 단일 성별 데이터 리스트
     */
    private List<AdminFrequencyGenderDataRes> buildSingleGenderData(
            Map<String, Map<String, Integer>> genderData,
            String gender) {

        AdminFrequencyGenderDataRes row = buildGenderRow(genderData, gender);
        return Collections.singletonList(row);
    }

    /**
     * 성별 구분 없이 데이터 생성 (계만)
     *
     * @param genderData 성별별 데이터
     * @return 계 행만 포함
     */
    private List<AdminFrequencyGenderDataRes> buildGenderDataWithoutSeparation(
            Map<String, Map<String, Integer>> genderData
    ) {
        // 모든 성별 합산
        Map<String, Integer> totalTargets = new HashMap<>();
        for (Map<String, Integer> targets : genderData.values()) {
            targets.forEach((target, cnt) ->
                    totalTargets.merge(target, cnt, Integer::sum)
            );
        }

        AdminFrequencyGenderDataRes totalData = AdminFrequencyGenderDataRes.builder()
                .gender("계")
                .K(totalTargets.getOrDefault("K", 0))
                .E(totalTargets.getOrDefault("E", 0))
                .M(totalTargets.getOrDefault("M", 0))
                .H(totalTargets.getOrDefault("H", 0))
                .build();
        totalData.calculateTotal();

        return Collections.singletonList(totalData);
    }

    /**
     * 특정 성별 행 생성
     *
     * @param genderData 성별별 데이터
     * @param gender     성별 (M, F, 기타)
     * @return 성별별 데이터 행
     */
    private AdminFrequencyGenderDataRes buildGenderRow(
            Map<String, Map<String, Integer>> genderData,
            String gender
    ) {
        Map<String, Integer> targets = genderData.getOrDefault(gender, Collections.emptyMap());

        AdminFrequencyGenderDataRes row = AdminFrequencyGenderDataRes.builder()
                .gender(gender)
                .K(targets.getOrDefault("K", 0))
                .E(targets.getOrDefault("E", 0))
                .M(targets.getOrDefault("M", 0))
                .H(targets.getOrDefault("H", 0))
                .build();
        row.calculateTotal();

        return row;
    }

    /**
     * 전체 합계 계산
     *
     * @param medicines 약품별 데이터 리스트
     * @param gender 성별 (M, F, ALL)
     * @return 전체 합계 (M, F, 계 또는 M 또는 F)
     */
    private List<AdminFrequencyGenderDataRes> calculateSummary(
            List<AdminFrequencyMedicineDataRes> medicines,
            String gender
    ) {
        if ("ALL".equals(gender)) {
            // ALL 선택 시 → M, F, 계 각각 합산
            AdminFrequencyGenderDataRes maleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_MALE);
            AdminFrequencyGenderDataRes femaleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_FEMALE);
            AdminFrequencyGenderDataRes totalSummary = AdminFrequencyGenderDataRes.initialize("계");

            for (AdminFrequencyMedicineDataRes medicine : medicines) {
                for (AdminFrequencyGenderDataRes genderData : medicine.getData()) {
                    if (GENDER_MALE.equals(genderData.getGender())) {
                        addToSummary(maleSummary, genderData);
                    } else if (GENDER_FEMALE.equals(genderData.getGender())) {
                        addToSummary(femaleSummary, genderData);
                    } else if ("계".equals(genderData.getGender())) {
                        addToSummary(totalSummary, genderData);
                    }
                }
            }

            maleSummary.calculateTotal();
            femaleSummary.calculateTotal();
            totalSummary.calculateTotal();

            return Arrays.asList(maleSummary, femaleSummary, totalSummary);
        } else if (GENDER_MALE.equals(gender)) {
            // M 선택 시 → M만 합산
            AdminFrequencyGenderDataRes maleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_MALE);

            for (AdminFrequencyMedicineDataRes medicine : medicines) {
                for (AdminFrequencyGenderDataRes genderData : medicine.getData()) {
                    if (GENDER_MALE.equals(genderData.getGender())) {
                        addToSummary(maleSummary, genderData);
                    }
                }
            }

            maleSummary.calculateTotal();

            return Collections.singletonList(maleSummary);
        } else if (GENDER_FEMALE.equals(gender)) {
            // F 선택 시 → F만 합산
            AdminFrequencyGenderDataRes femaleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_FEMALE);

            for (AdminFrequencyMedicineDataRes medicine : medicines) {
                for (AdminFrequencyGenderDataRes genderData : medicine.getData()) {
                    if (GENDER_FEMALE.equals(genderData.getGender())) {
                        addToSummary(femaleSummary, genderData);
                    }
                }
            }

            femaleSummary.calculateTotal();

            return Collections.singletonList(femaleSummary);
        } else {
            // 기본값 (ALL)
            AdminFrequencyGenderDataRes maleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_MALE);
            AdminFrequencyGenderDataRes femaleSummary = AdminFrequencyGenderDataRes.initialize(GENDER_FEMALE);
            AdminFrequencyGenderDataRes totalSummary = AdminFrequencyGenderDataRes.initialize("계");

            for (AdminFrequencyMedicineDataRes medicine : medicines) {
                for (AdminFrequencyGenderDataRes genderData : medicine.getData()) {
                    if (GENDER_MALE.equals(genderData.getGender())) {
                        addToSummary(maleSummary, genderData);
                    } else if (GENDER_FEMALE.equals(genderData.getGender())) {
                        addToSummary(femaleSummary, genderData);
                    } else if ("계".equals(genderData.getGender())) {
                        addToSummary(totalSummary, genderData);
                    }
                }
            }

            maleSummary.calculateTotal();
            femaleSummary.calculateTotal();
            totalSummary.calculateTotal();

            return Arrays.asList(maleSummary, femaleSummary, totalSummary);
        }
    }

    /**
     * 합계에 데이터 추가
     *
     * @param summary    합계 데이터
     * @param genderData 추가할 데이터
     */
    private void addToSummary(AdminFrequencyGenderDataRes summary, AdminFrequencyGenderDataRes genderData) {
        summary.setK(summary.getK() + (genderData.getK() != null ? genderData.getK() : 0));
        summary.setE(summary.getE() + (genderData.getE() != null ? genderData.getE() : 0));
        summary.setM(summary.getM() + (genderData.getM() != null ? genderData.getM() : 0));
        summary.setH(summary.getH() + (genderData.getH() != null ? genderData.getH() : 0));
    }
}
