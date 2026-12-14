package com.healingsam.angeljournal.user.medical.survey.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyRes;
import com.healingsam.angeljournal.user.admin.medical.survey.mapper.AdminMedicalSurveyMapper;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.user.domain.MedicalSurvey;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medical.PatientType;
import com.healingsam.angeljournal.user.medical.survey.dto.req.MedicalSurveySaveReq;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingListReq;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyDetailRes;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyWaitingListRes;
import com.healingsam.angeljournal.user.medical.survey.mapper.MedicalSurveyMapper;
import com.healingsam.angeljournal.user.medical.survey.sse.MedicalWaitingSseBroadcaster;
import com.healingsam.angeljournal.user.student.mapper.StudentMapper;
import com.healingsam.angeljournal.user.worker.mapper.WorkerMapper;
import java.util.Arrays;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicalSurveyService {

    private final AdminMedicalSurveyMapper adminMedicalSurveyMapper;
    private final MedicalSurveyMapper medicalSurveyMapper;
    private final StudentMapper studentMapper;
    private final WorkerMapper workerMapper;
    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;
    private final AuthUtils authUtils;

    // 문진표 상세 조회
    public MedicalSurveyDetailRes findMedicalSurvey(Integer medicalSurveyOid) {
        MedicalSurvey medicalSurvey = medicalSurveyMapper.selectByOid(medicalSurveyOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICAL_SURVEY_NOT_FOUND));

        Student student = studentMapper.selectByOid(medicalSurvey.getPatientOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(student.getSchoolOid());

        return medicalSurvey.toDTO();
    }

    // 진료 대기자 목록
    public List<MedicalSurveyWaitingListRes> findWaitingList(WaitingListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<Integer> list = Arrays.stream(request.getState().split(",")).map(Integer::parseInt)
            .toList();
        request.setStateList(list);

        return medicalSurveyMapper.selectWaitingList(request);
    }

    // 문진표 작성 저장
    @Transactional
    public void saveMedicalSurvey(MedicalSurveySaveReq request) {

        AdminMedicalSurveyRes adminMedicalSurvey;
        int schoolOid;

        if (request.getPatientType() == PatientType.S) { // 학생이 환자

            Student student = studentMapper.selectByOid(request.getPatientOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

            authUtils.isSchoolMemberBySchoolOid(student.getSchoolOid());

            schoolOid = student.getSchoolOid();
            adminMedicalSurvey = adminMedicalSurveyMapper.selectDetails(schoolOid)
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_NOT_FOUND));

        } else if (request.getPatientType() == PatientType.W) { // 교직원이 환자

            Worker worker = workerMapper.selectByOid(request.getPatientOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.WORKER_NOT_FOUND));

            authUtils.isSchoolMemberBySchoolOid(worker.getSchoolOid());

            schoolOid = worker.getSchoolOid();
            adminMedicalSurvey = adminMedicalSurveyMapper.selectDetails(schoolOid)
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_NOT_FOUND));
        } else {
            throw new CommonException(ExceptionCode.UNKNOWN_ERROR);
        }

        MedicalSurvey medicalSurvey = MedicalSurvey.builder().patientOid(request.getPatientOid())
            .no1Answer(request.getNo1Answer() == null || request.getNo1Answer().isEmpty() ? null
                : request.getNo1Answer())
            .no2Answer(request.getNo2Answer() == null || request.getNo2Answer().isEmpty() ? null
                : request.getNo2Answer())
            .no3Answer(request.getNo3Answer() == null ? null
                : request.getNo3Answer())
            .state(0).build();

        // 4번
        if (request.getNo4Answer() != null && !request.getNo4Answer().isEmpty()) {
            medicalSurvey.setNo4Answer(request.getNo4Answer());
        }

        if (request.getNo4MedicineName() != null && !request.getNo4MedicineName().isEmpty()) {
            medicalSurvey.setNo4MedicineName(request.getNo4MedicineName());
        }

        if (request.getNo4MealTime() != null && !request.getNo4MealTime().isEmpty()) {
            medicalSurvey.setNo4MealTime(request.getNo4MealTime());
        }

        // 5번
        if (request.getNo5Answer() != null && !request.getNo5Answer().isEmpty()) {
            medicalSurvey.setNo5Answer(request.getNo5Answer());
        }

        if (request.getNo5MedicineName() != null && !request.getNo5MedicineName().isEmpty()) {
            medicalSurvey.setNo5MedicineName(request.getNo5MedicineName());
        }

        if (request.getNo5FoodName() != null && !request.getNo5FoodName().isEmpty()) {
            medicalSurvey.setNo5FoodName(request.getNo5FoodName());
        }

        // 6번
        if (request.getNo6Answer() != null && !request.getNo6Answer().isEmpty()) {
            medicalSurvey.setNo6Answer(request.getNo6Answer());
        }

        medicalSurveyMapper.insertMedicalSurvey(medicalSurvey);
        // 신규 대기 건 등록 알림: 클라이언트는 SSE 수신 후 목록 API 재호출
        medicalWaitingSseBroadcaster.broadcast(schoolOid, "waiting-added");
    }

    // 진료 상태 변경
    public void modifyWaitingState(int oid, int state) {

        MedicalSurvey medicalSurvey = medicalSurveyMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICAL_SURVEY_NOT_FOUND));

        Student student = studentMapper.selectByOid(medicalSurvey.getPatientOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(student.getSchoolOid());

        // 진료 대기 상태가 아니면
        if (medicalSurvey.getState() != 0) {
            throw new CommonException(ExceptionCode.MEDICAL_SURVEY_ALREADY_TREATMENT,
                HttpStatus.NO_CONTENT);
        }

        medicalSurveyMapper.updateWaitingStatus(oid, state);
        // 대기열에서 이탈(상태 변경) 알림
        Integer schoolOid = medicalSurveyMapper.selectSchoolOidByMedicalSurveyOid(oid);
        if (schoolOid != null) {
            medicalWaitingSseBroadcaster.broadcast(schoolOid, "waiting-removed");
        }
    }
}
