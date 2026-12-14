package com.healingsam.angeljournal.user.health.room.pass.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.diary.log.dto.req.MainDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.res.MainDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.log.service.DiaryLogService;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.HealthRoomPass;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.health.room.pass.dto.req.HealthRoomPassModifyReq;
import com.healingsam.angeljournal.user.health.room.pass.dto.req.HealthRoomPassUpsertReq;
import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import com.healingsam.angeljournal.user.health.room.pass.mapper.HealthRoomPassMapper;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class HealthRoomPassService {

    private final DiaryLogService diaryLogService;
    private final HealthRoomPassMapper healthRoomPassMapper;
    private final DiaryMapper diaryMapper;
    private final DiaryLogMapper diaryLogMapper;
    private final AuthUtils authUtils;

    public HealthRoomPassRes findByOid(int oid) {

        HealthRoomPassRes dto = healthRoomPassMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_ROOM_PASS_NOT_FOUND))
            .toDto();

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(dto.getDiaryLogOid()));

        return dto;
    }

    public HealthRoomPassRes findByDiaryLogOid(int diaryLogOid) {

        HealthRoomPassRes dto = healthRoomPassMapper.selectByDiaryLogOid(diaryLogOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_ROOM_PASS_NOT_FOUND))
            .toDto();

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(dto.getDiaryLogOid()));

        return dto;
    }

    // 생성 및 수정
    public HealthRoomPassRes upsertHealthRoomPass(HealthRoomPassUpsertReq request) {

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(request.getDiaryLogOid()));

        log.info("보건일 이용 확인증 생성 - diaryLogOid: {}", request.getDiaryLogOid());

        // 이미 저장되어 있는지 확인
        HealthRoomPass healthRoomPass = healthRoomPassMapper.selectByDiaryLogOid(
            request.getDiaryLogOid()).orElse(null);

        // 일지 기록 조회
        DiaryLog diaryLog = diaryLogMapper.selectByOid(request.getDiaryLogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        // 일지 기록 데이터 종합 조회
        // 교원인지 학생인지 확인하여 hasWorker 설정
        boolean isWorker = "W".equals(diaryLog.getFlag());
        MainDiaryLogReq mainDiaryLogReq = MainDiaryLogReq.builder()
            .diaryOid(diaryLog.getDiaryOid())
            .diaryLogOid(request.getDiaryLogOid())
            .hasWorker(isWorker)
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
        LocalDateTime registDt = mainDiaryLog.getRegistDt();
        String date = mainDiaryLog.getDate();

        // 데이터 정립
        String grade = mainDiaryLog.getGrade();
        String className = mainDiaryLog.getClassName();
        String name = mainDiaryLog.getName();
        String symptom = symptomList.stream().map(SymptomInfoRes::getName) // 증상 및 보건실 방문 이유
            .collect(Collectors.joining(", "));
        String treatment = treatmentList.stream().map(TreatmentInfoRes::getTreatment) // 처치 및 처방
            .collect(Collectors.joining(", "));
        String usingMonth =
            healthRoomPass == null ? date.substring(5, 7)
                : healthRoomPass.getUsingMonth() != null ? healthRoomPass.getUsingMonth() : null;
        String usingDay =
            healthRoomPass == null ? date.substring(8, 10)
                : healthRoomPass.getUsingDay() != null ? healthRoomPass.getUsingDay() : null;
        String usingStartTime = healthRoomPass != null && healthRoomPass.getUsingStartTime() != null
            ? healthRoomPass.getUsingStartTime()
            : mainDiaryLog.getLTime() != null ? mainDiaryLog.getLTime()
                : null;
        String usingEndTime = healthRoomPass != null && healthRoomPass.getUsingEndTime() != null
            ? healthRoomPass.getUsingEndTime()
            : mainDiaryLog.getExitTime() != null ? mainDiaryLog.getExitTime() : null;
        String teacherName = mainDiaryLog.getTreater();

        if (healthRoomPass == null) {

            HealthRoomPass entity = HealthRoomPass.builder()
                .diaryLogOid(diaryLog.getOid())
                .grade(grade).className(className).name(name).symptom(symptom).treatment(treatment)
                .usingDay(usingDay)
                .usingMonth(usingMonth).usingStartTime(usingStartTime).usingEndTime(usingEndTime)
                .teacherName(teacherName).build();

            int result = healthRoomPassMapper.insertHealthRoomPass(entity);

            if (result < 1) {
                throw new CommonException(ExceptionCode.HEALTH_ROOM_PASS_INSERT_ERROR);
            }

            entity = healthRoomPassMapper.selectByOid(entity.getOid()).get();

            return entity.toDto();
        }

        healthRoomPass.setGrade(grade);
        healthRoomPass.setClassName(className);
        healthRoomPass.setName(name);
        healthRoomPass.setSymptom(symptom);
        healthRoomPass.setTreatment(treatment);
        healthRoomPass.setUsingDay(usingDay);
        healthRoomPass.setUsingMonth(usingMonth);
        healthRoomPass.setUsingStartTime(usingStartTime);
        healthRoomPass.setUsingEndTime(usingEndTime);
        healthRoomPass.setTeacherName(teacherName);

        healthRoomPassMapper.updateHealthRoomPass(healthRoomPass);

        return healthRoomPass.toDto();
    }

    // 수정
    public HealthRoomPassRes modifyHealthRoomPass(int oid, HealthRoomPassModifyReq request) {

        HealthRoomPass healthRoomPass = healthRoomPassMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_ROOM_PASS_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(healthRoomPass.getDiaryLogOid()));

        HealthRoomPass entity = request.toEntity();
        entity.setOid(oid);

        healthRoomPassMapper.updateHealthRoomPass(entity);

        // 일지의 입실/퇴실 시간도 동기화
        DiaryLog diaryLog = diaryLogMapper.selectByOid(healthRoomPass.getDiaryLogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        diaryLogMapper.updateTime(diaryLog.getOid(), request.getUsingStartTime(),
            request.getUsingEndTime());

        entity = healthRoomPassMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_ROOM_PASS_NOT_FOUND));

        return entity.toDto();
    }
}
