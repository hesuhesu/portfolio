package com.healingsam.angeljournal.user.health.management.method.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.diary.log.dto.req.MainDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.res.MainDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.log.service.DiaryLogService;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.HealthManagementMethod;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.health.management.method.dto.req.HealthManagementMethodModifyReq;
import com.healingsam.angeljournal.user.health.management.method.dto.req.HealthManagementMethodSaveReq;
import com.healingsam.angeljournal.user.health.management.method.dto.res.HealthManagementMethodRes;
import com.healingsam.angeljournal.user.health.management.method.mapper.HealthManagementMethodMapper;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class HealthManagementMethodService {

    private final DiaryLogService diaryLogService;
    private final HealthManagementMethodMapper healthManagementMethodMapper;
    private final DiaryLogMapper diaryLogMapper;
    private final AuthUtils authUtils;

    public HealthManagementMethodRes findByOid(int oid) {

        HealthManagementMethodRes dto = healthManagementMethodMapper.selectByOid(oid).orElseThrow(
            () -> new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_NOT_FOUND)).toDto();

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(dto.getDiaryLogOid()));

        return dto;
    }

    public HealthManagementMethodRes findByDiaryLogOid(int diaryLogOid) {

        authUtils.isSchoolMemberBySchoolOid(diaryLogMapper.selectSchoolOidByOid(diaryLogOid));

        return healthManagementMethodMapper.selectByDiaryLogOid(diaryLogOid).orElseThrow(
            () -> new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_NOT_FOUND)).toDto();
    }

    // 생성
    public HealthManagementMethodRes saveHealthManagementMethod(
        HealthManagementMethodSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(request.getDiaryLogOid()));

        log.info("건강관리쪽지 생성 - diaryLogOid: {}", request.getDiaryLogOid());

        // 이미 저장되어 있는지 확인
        Optional<HealthManagementMethod> healthManagementMethod = healthManagementMethodMapper.selectByDiaryLogOid(
            request.getDiaryLogOid());
        if (healthManagementMethod.isPresent()) {
            log.error("건강관리쪽지 생성 실패, 이미 생성되어 있음 - oid: {}", healthManagementMethod.get().getOid());
            throw new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_ALREADY_EXISTS);
        }

        // 일지 기록 조회
        DiaryLog diaryLog = diaryLogMapper.selectByOid(request.getDiaryLogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        // 일지 기록 데이터 종합 조회
        // 교원인지 학생인지 확인하여 hasWorker 설정
        boolean isWorker = "W".equals(diaryLog.getFlag());
        MainDiaryLogReq mainDiaryLogReq = MainDiaryLogReq.builder().diaryOid(diaryLog.getDiaryOid())
            .diaryLogOid(request.getDiaryLogOid())
            .hasWorker(isWorker)  // 추가된 부분
            .build();

        List<MainDiaryLogRes> mainDiaryLogRes = diaryLogService.findMainDiaryLogList(
            mainDiaryLogReq);

        if (mainDiaryLogRes.isEmpty()) {
            throw new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND);
        }

        if (mainDiaryLogRes.getFirst().getSymptomList().isEmpty()) {
            throw new CommonException(ExceptionCode.SYMPTOM_LOG_NOT_FOUND);
        } else if (mainDiaryLogRes.getFirst().getSymptomList().isEmpty()) {
            throw new CommonException(ExceptionCode.TREATMENT_LOG_NOT_FOUND);
        }

        MainDiaryLogRes mainDiaryLog = mainDiaryLogRes.getFirst();

        List<SymptomInfoRes> symptomList = mainDiaryLog.getSymptomList();
        List<TreatmentInfoRes> treatmentList = mainDiaryLog.getTreatmentList();

        // 데이터 정립
        String grade = mainDiaryLog.getGrade();
        String className = mainDiaryLog.getClassName();
        String name = mainDiaryLog.getName();
        String symptom = symptomList.stream().map(SymptomInfoRes::getName) // 증상 및 보건실 방문 이유
            .collect(Collectors.joining(", "));
        String treatment = treatmentList.stream().map(TreatmentInfoRes::getTreatment) // 처치 및 처방
            .collect(Collectors.joining(", "));
        String teacherName = mainDiaryLog.getTreater();

        // 건강관리 쪽지 관리 정보 조회
//        AdminHealthManagementMethod adminHealthManagementMethod = adminHealthManagementMethodMapper.selectByOid(
//                request.getAdminHealthManagementMethodOid())
//            .orElseThrow(
//                () -> new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        HealthManagementMethod entity = HealthManagementMethod.builder()
            .diaryLogOid(diaryLog.getOid()).grade(grade).className(className).name(name)
            .symptom(symptom).treatment(treatment).method(null).teacherName(teacherName).build();

        int result = healthManagementMethodMapper.insertHealthManagementMethod(entity);

        if (result < 1) {
            throw new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_INSERT_ERROR);
        }

        entity = healthManagementMethodMapper.selectByOid(entity.getOid()).get();

        return entity.toDto();
    }

    // 수정
    public HealthManagementMethodRes modifyHealthManagementMethod(int oid,
        HealthManagementMethodModifyReq request) {

        HealthManagementMethod healthManagementMethod = healthManagementMethodMapper.selectByOid(
            oid).orElseThrow(
            () -> new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(healthManagementMethod.getDiaryLogOid()));

        HealthManagementMethod entity = request.toEntity();
        entity.setOid(oid);

        healthManagementMethodMapper.updateHealthManagementMethod(entity);

        entity = healthManagementMethodMapper.selectByOid(oid).orElseThrow(
            () -> new CommonException(ExceptionCode.HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        return entity.toDto();
    }
}
