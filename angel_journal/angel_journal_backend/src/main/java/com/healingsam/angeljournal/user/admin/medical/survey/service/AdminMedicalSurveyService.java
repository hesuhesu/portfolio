package com.healingsam.angeljournal.user.admin.medical.survey.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.req.AdminMedicalSurveyModifyReq;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurvey2Res;
import com.healingsam.angeljournal.user.admin.medical.survey.mapper.AdminMedicalSurveyMapper;
import com.healingsam.angeljournal.user.admin.medical.survey.option.mapper.AdminMedicalSurveyOptionMapper;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurvey;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminMedicalSurveyService {

    private final AdminMedicalSurveyMapper adminMedicalSurveyMapper;
    private final AdminMedicalSurveyOptionMapper adminMedicalSurveyOptionMapper;
    private final SchoolMapper schoolMapper;
    private final AuthUtils authUtils;

    @Transactional
    public AdminMedicalSurvey2Res findAdminMedicalSurvey(Integer schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        log.info("문진표 질문 관리 정보 조회 - school_oid : {}", schoolOid);

        AdminMedicalSurvey adminMedicalSurvey = adminMedicalSurveyMapper.selectDetails2(schoolOid)
            .orElse(null);

        String year = DateUtils.getCurrentFiscalYear();

        if (adminMedicalSurvey == null) { // 없으면 생성

            School school = schoolMapper.selectByOid(schoolOid)
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            Map<String, List<Map<String, YN>>> gradeList = new HashMap<>();
            if (school.getType().equals("A")) {
                String[] subList = school.getSchoolSub().split(",");
                for (String sub : subList) {
                    List<Map<String, YN>> list = schoolMapper.selectSchoolGrades(schoolOid, sub,
                            null, year).stream()
                        .map(e -> Map.of(e, YN.N)).toList();

//                    if (list.isEmpty()) {
//                        throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//                    }

                    gradeList.put(sub, list);

                }
            } else {
                List<Map<String, YN>> list = schoolMapper.selectSchoolGrades(schoolOid,
                        school.getType(), null, year)
                    .stream()
                    .map(e -> Map.of(e, YN.N)).toList();

//                if (list.isEmpty()) {
//                    throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//                }

                gradeList.put(school.getType(), list);
            }

//            if (gradeList.isEmpty()) {
//                throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//            }

            // 학년 구분 별 학년 목록 조회
            String usingDetail = MapperUtils.toJSON(gradeList);

            adminMedicalSurvey = AdminMedicalSurvey.builder().schoolOid(schoolOid)
                .usingDetail(usingDetail).build();

            int result = adminMedicalSurveyMapper.insertAdminMedicalSurvey2(adminMedicalSurvey);

            if (result < 1) {
                throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_INSERT_ERROR);
            }
        } else { // adminMedicalSurvey 존재 → 학년 동기화 (추가 + 삭제)

            // 1. 기존 usingDetail 파싱
            Map<String, List<Map<String, YN>>> gradeList =
                MapperUtils.toObject(
                    adminMedicalSurvey.getUsingDetail(),
                    new TypeReference<Map<String, List<Map<String, YN>>>>() {
                    }
                );

            School school = schoolMapper.selectByOid(schoolOid)
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            if (school.getType().equals("A")) {
                String[] subList = school.getSchoolSub().split(",");

                // ❌ 더 이상 존재하지 않는 sub 제거
                gradeList.keySet().retainAll(Arrays.asList(subList));

                for (String sub : subList) {

                    // 현재 학년 목록 (DB 기준)
                    List<String> currentGrades =
                        schoolMapper.selectSchoolGrades(schoolOid, sub, null, year);

//                    if (currentGrades.isEmpty()) {
//                        throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//                    }

                    Set<String> currentGradeSet = new HashSet<>(currentGrades);

                    // 기존 학년 목록
                    List<Map<String, YN>> existingGrades =
                        gradeList.computeIfAbsent(sub, k -> new ArrayList<>());

                    // 기존 학년 Map으로 변환
                    Map<String, YN> existingGradeMap = new LinkedHashMap<>();
                    for (Map<String, YN> m : existingGrades) {
                        m.forEach(existingGradeMap::put);
                    }

                    // ❌ 사라진 학년 제거
                    existingGradeMap.keySet().retainAll(currentGradeSet);

                    // ✅ 신규 학년 추가 (N)
                    for (String grade : currentGrades) {
                        existingGradeMap.putIfAbsent(grade, YN.N);
                    }

                    // 다시 List<Map<>> 구조로 변환
                    List<Map<String, YN>> newGradeList = existingGradeMap.entrySet().stream()
                        .map(e -> Map.of(e.getKey(), e.getValue()))
                        .toList();

                    gradeList.put(sub, newGradeList);
                }

            } else {

                String type = school.getType();

                List<String> currentGrades =
                    schoolMapper.selectSchoolGrades(schoolOid, type, null, year);

//                if (currentGrades.isEmpty()) {
//                    throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//                }

                Set<String> currentGradeSet = new HashSet<>(currentGrades);

                List<Map<String, YN>> existingGrades =
                    gradeList.computeIfAbsent(type, k -> new ArrayList<>());

                Map<String, YN> existingGradeMap = new LinkedHashMap<>();
                for (Map<String, YN> m : existingGrades) {
                    existingGradeMap.putAll(m);
                }

                // ❌ 삭제
                existingGradeMap.keySet().retainAll(currentGradeSet);

                // ✅ 추가
                for (String grade : currentGrades) {
                    existingGradeMap.putIfAbsent(grade, YN.N);
                }

                gradeList.put(
                    type,
                    existingGradeMap.entrySet().stream()
                        .map(e -> Map.of(e.getKey(), e.getValue()))
                        .toList()
                );
            }

//            if (gradeList.isEmpty()) {
//                throw new CommonException(ExceptionCode.SCHOOL_GRADE_INFO_NOT_FOUND);
//            }

            // 3. JSON으로 변환 후 업데이트
            String usingDetail = MapperUtils.toJSON(gradeList);
            adminMedicalSurvey.setUsingDetail(usingDetail);

            int result = adminMedicalSurveyMapper.updateAdminMedicalSurvey2(adminMedicalSurvey);

            if (result < 1) {
                throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_UPDATE_ERROR);
            }
        }

        return adminMedicalSurvey.toDTO();
    }

    // 수정
    @Transactional
    public AdminMedicalSurvey modifyAdminMedicalSurvey(AdminMedicalSurveyModifyReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        AdminMedicalSurvey adminMedicalSurvey = adminMedicalSurveyMapper.selectByOidAndSchoolOid(
                request.getOid(), request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_NOT_FOUND));

        String usingDetail = MapperUtils.toJSON(request.getUsingDetail());

        adminMedicalSurvey.setUsingDetail(usingDetail);
        adminMedicalSurvey.setNo1UseYn(request.getNo1UseYn());
        adminMedicalSurvey.setNo2UseYn(request.getNo2UseYn());
        adminMedicalSurvey.setNo3UseYn(request.getNo3UseYn());
        adminMedicalSurvey.setNo4UseYn(request.getNo4UseYn());
        adminMedicalSurvey.setNo5UseYn(request.getNo5UseYn());
        adminMedicalSurvey.setNo6UseYn(request.getNo6UseYn());

        adminMedicalSurveyMapper.updateAdminMedicalSurvey2(adminMedicalSurvey);

        return adminMedicalSurvey;
    }

//    // 문진표 질문관리 수정
//    @Transactional
//    public void updateAdminMedicalSurvey(AdminMedicalSurveyModifyReq request) {
//
//        if (request.getSchoolOid() == null) {
//            throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_SCHOOL_OID_MISS);
//        }
//
//        if (request.getOid() == null) {
//            throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_OID_MISS);
//        }
//
//        adminMedicalSurveyMapper.selectByOidAndSchoolOid(request.getOid(), request.getSchoolOid())
//            .orElseThrow(() -> new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_NOT_FOUND));
//
////        AdminMedicalSurvey entity = request.toEntity();
////        adminMedicalSurveyMapper.updateAdminMedicalSurvey(entity);
//
//        // 질문 옵션 삭제
//        int result = adminMedicalSurveyOptionMapper.deleteAllByAdminMedicalSurveyOid(
//            request.getOid());
//        if (result < 1) {
//            throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_OPTION_DELETE_FAILED);
//        }
//
//        // 질문 옵션 새로 저장
//        List<AdminMedicalSurveyOption> list = new ArrayList<>();
//        request.getNo4Options().forEach(option -> {
//            list.add(option.toEntity(request.getOid()));
//        });
//        request.getNo5Options().forEach(option -> {
//            list.add(option.toEntity(request.getOid()));
//        });
//        request.getNo6Options().forEach(option -> {
//            list.add(option.toEntity(request.getOid()));
//        });
//
//        result = adminMedicalSurveyOptionMapper.insertAll(list);
//
//        if (result < 1) {
//            throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_OPTION_INSERT_FAILED);
//        }
//    }
}
