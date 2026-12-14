package com.healingsam.angeljournal.user.diary.log.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DataUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.admin.program.management.mapper.AdminProgramManagementMapper;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiarySaveReq;
import com.healingsam.angeljournal.user.diary.dto.res.DiarySaveRes;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogCopyReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogExcelReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogHistoryTreatmentReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogRollbackReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogStatisticReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogStatisticReq.Type;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryStatusListReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.MainDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.SaveDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TransferReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TransferVO;
import com.healingsam.angeljournal.user.diary.log.dto.req.TransferVO.Data;
import com.healingsam.angeljournal.user.diary.log.dto.req.TreatmentHistoryReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TreatmentHistoryReq.Target;
import com.healingsam.angeljournal.user.diary.log.dto.res.CountRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogStatisticRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogSummaryRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryStatusListRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.MainDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.SaveDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.TreatmentHistoryRes;
import com.healingsam.angeljournal.user.diary.log.enums.DiaryLogFlagType;
import com.healingsam.angeljournal.user.diary.log.enums.MoveType;
import com.healingsam.angeljournal.user.diary.log.enums.OtherInst;
import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.log.run.history.mapper.DiaryLogRunHistoryMapper;
import com.healingsam.angeljournal.user.diary.log.run.history.sevice.DiaryLogRunHistoryService;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.diary.service.DiaryService;
import com.healingsam.angeljournal.user.domain.AdminProgramManagement;
import com.healingsam.angeljournal.user.domain.Commcode;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.DiaryLogRunHistory;
import com.healingsam.angeljournal.user.domain.ExternalPerson;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.external.person.mapper.ExternalPersonMapper;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import com.healingsam.angeljournal.user.file.mapper.FileMapper;
import com.healingsam.angeljournal.user.file.service.FileService;
import com.healingsam.angeljournal.user.medical.survey.mapper.MedicalSurveyMapper;
import com.healingsam.angeljournal.user.medical.survey.sse.MedicalWaitingSseBroadcaster;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.student.mapper.StudentMapper;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomInfoRes;
import com.healingsam.angeljournal.user.symptom.log.mapper.SymptomLogMapper;
import com.healingsam.angeljournal.user.symptom.log.service.SymptomLogService;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentDetailRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import com.healingsam.angeljournal.user.treatment.log.mapper.TreatmentLogMapper;
import com.healingsam.angeljournal.user.treatment.log.service.TreatmentLogService;
import com.healingsam.angeljournal.user.worker.mapper.WorkerMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.function.Function;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class DiaryLogService {

    private final CommcodeMapper commcodeMapper;
    private final DiaryLogRunHistoryMapper diaryLogRunHistoryMapper;
    private final DiaryService diaryService;
    private final SymptomLogService symptomLogService;
    private final TreatmentLogService treatmentLogService;
    private final AuthUtils authUtils;
    @Value("${file.resourcePath}")
    private String resourcePath;

    private final DiaryLogMapper diaryLogMapper;
    private final StudentMapper studentMapper;
    private final WorkerMapper workerMapper;
    private final ExternalPersonMapper externalPersonMapper;
    private final AdminProgramManagementMapper adminProgramManagementMapper;
    private final DiaryMapper diaryMapper;
    private final SchoolMapper schoolMapper;
    private final SymptomLogMapper symptomLogMapper;
    private final TreatmentLogMapper treatmentLogMapper;
    private final FileMapper fileMapper;
    private final FileUtils fileUtils;
    private final FileService fileService;
    private final MemberMapper memberMapper;
    private final DiaryLogRunHistoryService diaryLogRunHistoryService;
    private final MedicalSurveyMapper medicalSurveyMapper;
    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;

    public List<MainDiaryLogRes> findMainDiaryLogList(MainDiaryLogReq request) {

        Diary diary = diaryMapper.selectByOid(request.getDiaryOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(diary.getSchoolOid());

        List<MainDiaryLogRes> response = diaryLogMapper.selectMainDiaryLogList(request);

        // 처치 상세 데이터 역직렬화 세팅
        for (MainDiaryLogRes mainDiaryLogRes : response) {
            for (TreatmentInfoRes treatmentInfoRes : mainDiaryLogRes.getTreatmentList()) {
                if (treatmentInfoRes.getTreatmentDetailJson() != null) {
                    TreatmentDetailRes detail = MapperUtils.toObject(
                        treatmentInfoRes.getTreatmentDetailJson(), TreatmentDetailRes.class);
                    treatmentInfoRes.setTreatmentDetail(detail);
                }
            }
        }

        return response;
    }

    // 치료 이력 조회
    public TreatmentHistoryRes findTreatmentHistory(TreatmentHistoryReq request,
        PaginationReq pageRequest) {

        log.info("치료 이력 조회 시작 - 환자 oid: {}, 환자 타입: {}", request.getPatientOid(),
            request.getTarget().getDescription());

        long time = System.currentTimeMillis();

        TreatmentHistoryRes response = new TreatmentHistoryRes();

        if (request.getTarget() == Target.S) {

            // 학생 정보 조회
            Student student = studentMapper.selectByOidAndSchoolOid(request.getPatientOid(),
                    request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

            List<DiaryLogSummaryRes> summaryRes = diaryLogMapper.selectStudentTreatmentHistory(
                student, request, pageRequest);

            response.setTreatmentHistory(summaryRes);

            response.setName(student.getName());
            response.setGender(student.getGender());
            response.setTocareYn(student.getTocareYn());
            response.setFlag("S");
            response.setSpecialYn(student.getSpecialYn());
            response.setGrade(student.getGrade());
            response.setClassName(student.getClassName());
            response.setPatientOid(student.getOid());
            response.setHealthMemo(student.getHealthMemo());
            response.setCaution(student.getCaution());
            response.setNo(student.getStdNo());
        } else if (request.getTarget() == Target.ES) {
            // 외부학생 정보 조회
            ExternalPerson externalPerson = externalPersonMapper.selectByOidAndSchoolOid(
                    request.getPatientOid(), request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.EXTERNAL_PERSON_NOT_FOUND));

            List<DiaryLogSummaryRes> summaryRes = diaryLogMapper.selectExternalTreatmentHistory(
                request.getPatientOid(), request.getStartDate(), request.getEndDate(), pageRequest);

            response.setTreatmentHistory(summaryRes);

            response.setName(externalPerson.getName());
            response.setGender(externalPerson.getGender());
            response.setTocareYn(externalPerson.getTocareYn());
            response.setFlag("ES");
            response.setSpecialYn(externalPerson.getSpecialYn());
            response.setGrade(externalPerson.getGrade());
            response.setClassName(externalPerson.getClassName());
            response.setPatientOid(externalPerson.getOid());
            response.setHealthMemo(externalPerson.getHealthMemo());
            response.setCaution(externalPerson.getCaution());
            response.setNo(null);
        } else if (request.getTarget() == Target.W) {

            // 교직원 정보 조회
            Worker worker = workerMapper.selectByOidAndSchoolOid(request.getPatientOid(),
                    request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.WORKER_NOT_FOUND));

            List<DiaryLogSummaryRes> summaryRes = diaryLogMapper.selectWorkerTreatmentHistory(
                request.getPatientOid(), request.getStartDate(), request.getEndDate(), pageRequest);

            response.setTreatmentHistory(summaryRes);

            response.setName(worker.getName());
            response.setGender(worker.getGender());
            response.setTocareYn(worker.getTocareYn());
            response.setFlag("W");
            response.setPatientOid(worker.getOid());
            response.setHealthMemo(worker.getHealthMemo());
            response.setCaution(worker.getCaution());
            response.setNo(null);
        } else {
            // 기타외부인 정보 조회
            ExternalPerson externalPerson = externalPersonMapper.selectByOidAndSchoolOid(
                    request.getPatientOid(), request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.EXTERNAL_PERSON_NOT_FOUND));

            List<DiaryLogSummaryRes> summaryRes = diaryLogMapper.selectExternalTreatmentHistory(
                request.getPatientOid(), request.getStartDate(), request.getEndDate(), pageRequest);

            response.setTreatmentHistory(summaryRes);

            response.setName(externalPerson.getName());
            response.setGender(externalPerson.getGender());
            response.setTocareYn(externalPerson.getTocareYn());
            response.setFlag("EP");
            response.setPatientOid(externalPerson.getOid());
            response.setHealthMemo(externalPerson.getHealthMemo());
            response.setCaution(externalPerson.getCaution());
            response.setNo(null);
        }

        log.info("history 조회 완료 : {}", (System.currentTimeMillis() - time) + "ms");
        return response;
    }

    // 보건실 이용 현황 목록 조회
    public List<DiaryStatusListRes> findStatusList(DiaryStatusListReq request) {

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        if (request.getSchoolSub() == null) {
            if (school.getType().equals("A")) {
                request.setOriginSchoolSub(school.getSchoolSub());
            } else {
                request.setOriginSchoolSub(school.getType());
            }
        } else {
            request.setOriginSchoolSub(request.getSchoolSub().name());
        }

        List<DiaryStatusListRes> response = diaryLogMapper.selectDiaryStatusList(request);

        for (DiaryStatusListRes res : response) {
            res.setDate(res.getDdate() + " " + res.getLTime());
//            res.setImageList(diaryLogMapper.selectDiaryLogFileByDiaryLogOid(res.getOid()));
        }

        return response;
    }

    @Transactional
    public SaveDiaryLogRes saveDiaryLog(SaveDiaryLogReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        int memberOid = ao.getMember().getOid();

        log.info("일지 로그(처치) 이력 저장/수정 시작 - patientOid: {}, flag: {}, diaryLogOid: {}",
            request.getPatientOid(), request.getFlag(), request.getDiaryLogOid());

        LocalDateTime now = LocalDateTime.now();

        SaveDiaryLogRes res = new SaveDiaryLogRes();

        // 1. 마감여부 체크
        String closedYear = diaryLogMapper.findClosedYearIfExists(request.getDiaryOid());
        if (closedYear != null) {
            throw new CommonException(ExceptionCode.DIARY_CLOSED);
        }

        // 환자 정보 유효성 확인
        if (request.getFlag() == DiaryLogFlagType.S) {
            Student student = studentMapper.selectByOidAndSchoolOid(request.getPatientOid(),
                    request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

            res.setCaution(student.getCaution());
            res.setHealthMemo(student.getHealthMemo());
        } else if (request.getFlag() == DiaryLogFlagType.W) {
            Worker worker = workerMapper.selectByOidAndSchoolOid(request.getPatientOid(),
                    request.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.WORKER_NOT_FOUND));

            res.setCaution(worker.getCaution());
            res.setHealthMemo(worker.getHealthMemo());
        } else if (request.getFlag() == DiaryLogFlagType.ES
            || request.getFlag() == DiaryLogFlagType.EP) {
            ExternalPerson ep = externalPersonMapper.selectByOidAndSchoolOid(
                request.getPatientOid(), request.getSchoolOid()).orElseThrow(
                () -> new CommonException(request.getFlag() == DiaryLogFlagType.EP
                    ? ExceptionCode.EXTERNAL_PERSON_NOT_FOUND
                    : ExceptionCode.EXTERNAL_PERSON_STUDENT_NOT_FOUND));

            res.setCaution(ep.getCaution());
            res.setHealthMemo(ep.getHealthMemo());
        }

        // 2. 신규 or 수정
        if (request.getDiaryLogOid() == null) {

            // 입실시간/퇴실시간 설정 정보 조회
            AdminProgramManagement adminProgramManagement = adminProgramManagementMapper.selectByMemberOid(
                memberOid).orElseThrow(
                () -> new CommonException(ExceptionCode.ADMIN_PROGRAM_MANAGEMENT_NOT_FOUND));

            // 입실시간
            LocalDateTime entryTime = now.minusMinutes(
                adminProgramManagement.getEntryOffsetMin() == null ? 0
                    : adminProgramManagement.getEntryOffsetMin());
            request.setEntryTime(DateUtils.toHHmm(entryTime));

//            // 자동 퇴실시간 사용 여부
//            YN exitOffsetYn = adminProgramManagement.getExitOffsetYn();

            // 퇴실 시간
//            if (exitOffsetYn == YN.Y) {
            LocalDateTime exitTime = now.plusMinutes(
                adminProgramManagement.getExitOffsetMin() == null ? 0
                    : adminProgramManagement.getExitOffsetMin());
            request.setExitTime(DateUtils.toHHmm(exitTime));
//            }

            // insert
            diaryLogMapper.insertDiaryLog(request);
            int insertedOid = request.getDiaryLogOid();

            // 문진표에서 '진료'를 누른 경우, 문진표 oid를 받고, diary_log와 연결
            if (request.getMedicalSurveyOid() != null) {
                medicalSurveyMapper.updateDiaryLogInfo(request.getMedicalSurveyOid(), insertedOid);
                // 대기 목록 화면이 문진표-일지 연결 갱신을 알 수 있도록 SSE 알림(재조회 유도)
                Integer surveySchoolOid = medicalSurveyMapper.selectSchoolOidByMedicalSurveyOid(
                    request.getMedicalSurveyOid());
                if (surveySchoolOid != null) {
                    medicalWaitingSseBroadcaster.broadcast(surveySchoolOid, "waiting-updated");
                }
            }

            res.setDbMode("insert");
            res.setDiarylogOid(insertedOid);

            if (request.getMedicalSurveyOid() == null) {
                // 실행 기록 저장
                DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                    .diaryLogOid(insertedOid).memberOid(request.getMemberOid())
                    .afterOid(insertedOid).type(RunHistoryType.DIARY_LOG_INSERT).build();

                diaryLogRunHistoryService.insertHistory(List.of(runHistory), request.getDiaryOid());
            }


        } else {
            if (request.getType() == null) {
                log.error("일지 기록 수정 에러 - type 필드 누락");
                throw new CommonException(ExceptionCode.DIARY_LOG_MODIFY_ERROR);
            }

            DiaryLog diaryLog = diaryLogMapper.selectByOid(request.getDiaryLogOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

            // 실행 기록
            DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                .diaryLogOid(request.getDiaryLogOid()).memberOid(request.getMemberOid())
                .type(request.getType()).build();

            if (request.getType() == RunHistoryType.PATIENT_UPDATE) { // 환자 정보 수정

                runHistory.setBeforeOid(diaryLog.getPatientOid());
                runHistory.setAfterOid(request.getPatientOid());

                // update
                diaryLogMapper.updateDiaryLog2(request.getDiaryLogOid(),
                    request.getType().getColumn(), request.getPatientOid());

            } else if (request.getType() == RunHistoryType.ENTRY_TIME_UPDATE) {

                runHistory.setBeforeData(
                    diaryLog.getLTime() == null ? null : String.valueOf(diaryLog.getLTime()));
                runHistory.setAfterData(request.getEntryTime());

                // update
                diaryLogMapper.updateDiaryLog2(request.getDiaryLogOid(),
                    request.getType().getColumn(), request.getEntryTime());
            } else if (request.getType() == RunHistoryType.EXIT_TIME_UPDATE) {

                runHistory.setBeforeData(
                    diaryLog.getExitTime() == null ? null : diaryLog.getExitTime().toString());
                runHistory.setAfterData(request.getExitTime());

                // update
                diaryLogMapper.updateDiaryLog2(request.getDiaryLogOid(),
                    request.getType().getColumn(), request.getExitTime());

            } else if (request.getType() == RunHistoryType.TREATER_UPDATE) {

                runHistory.setBeforeData(String.valueOf(diaryLog.getTreater()));
                runHistory.setAfterData(request.getTreater());

                // update
                diaryLogMapper.updateDiaryLog2(request.getDiaryLogOid(),
                    request.getType().getColumn(), request.getTreater());
            } else {
                log.error("일지 기록 수정 에러 - type 정보 유효성 문제");
                throw new CommonException(ExceptionCode.DIARY_LOG_MODIFY_ERROR);
            }

            res.setDbMode("update");
            res.setDiarylogOid(request.getDiaryLogOid());

            // 실행 기록 저장
            diaryLogRunHistoryService.insertHistory(List.of(runHistory), request.getDiaryOid());
        }

        res.setDiaryOid(request.getDiaryOid());
        res.setFlag(request.getFlag().name());
        res.setPatientOid(request.getPatientOid());
        res.setEntryTime(request.getEntryTime());
        res.setExitTime(request.getExitTime());
        res.setTreater(request.getTreater());

        return res;
    }

    // 삭제 상태로 업데이트
    @Transactional
    public void modifyAsDelete(List<Integer> list, AuthenticationObject ao) {

        List<DiaryLogRunHistory> runHistoryList = new ArrayList<>();
        int diaryOid = 0;

        for (int oid : list) {

            log.info("일지 기록 삭제 상태로 업데이트 - oid: {}", oid);

            DiaryLog beforeDiaryLog = diaryLogMapper.selectByOid(oid)
                .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

            diaryOid = beforeDiaryLog.getDiaryOid();

            Diary diary = diaryMapper.selectByOid(diaryOid)
                .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

            authUtils.isSchoolMemberBySchoolOid(diary.getSchoolOid());

            diaryLogMapper.updateStateAsDelete(oid);

            Optional<DiaryLog> diaryLog = diaryLogMapper.selectByOid(oid);

            if (diaryLog.isPresent()) {
                log.error("일지 기록 삭제 상태로 업데이트 실패 - oid: {}", oid);
                throw new CommonException(ExceptionCode.DIARY_LOG_UPDATE_ERROR);
            }

            DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                .diaryLogOid(beforeDiaryLog.getOid()).memberOid(ao.getMember().getOid())
                .beforeOid(beforeDiaryLog.getOid()).afterOid(beforeDiaryLog.getOid())
                .type(RunHistoryType.DIARY_LOG_DELETE).build();

            runHistoryList.add(runHistory);
        }

        // 실행 기록 저장
        diaryLogRunHistoryService.insertHistory(runHistoryList, diaryOid);
    }

    // 일지 기록 복사/이돌
    @Transactional
    public void copyOrMoveDiaryLog(DiaryLogCopyReq request) {

        List<DiaryLogRunHistory> runHistoryList = new ArrayList<>();

        // 일지 조회
        Diary savedDiary = diaryMapper.selectByOid(request.getDiaryOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        // 학교 조회
        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        List<DiaryLogRes> diaryLogList = new ArrayList<>(); // 기존 diary_log
        List<DiaryLog> newDiaryLogList = new ArrayList<>(); // 새로 생기는 diary_log

        if (request.getDiaryLogOidList() != null && !request.getDiaryLogOidList().isEmpty()) {
            for (int oid : request.getDiaryLogOidList()) {
                DiaryLogRes foundDiaryLog = diaryLogMapper.selectByOid2(oid)
                    .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));
                diaryLogList.add(foundDiaryLog);
            }
        } else {
            diaryLogList.addAll(
                diaryLogMapper.selectByDate(request.getSchoolOid(), request.getStartDate()));
        }

        if (diaryLogList.isEmpty()) {
            throw new CommonException(ExceptionCode.DIARY_LOG_ROLL_BACK_DATA_NOT_FOUND);
        }

        // 이동이면, dbsts 를 D로 업데이트
        if (request.getType() == MoveType.M) {
            for (DiaryLogRes dr : diaryLogList) {
                diaryLogMapper.updateStateAsDelete(dr.getOid());
            }
        }

        for (DiaryLogRes dl : diaryLogList) {
            String schoolSub = dl.getSchoolSub();

            Diary diary;

            // 일지 있는지 확인하고, 없으면 생성
            Optional<Diary> foundDiary = diaryMapper.selectBySchoolAndDate(request.getSchoolOid(),
                schoolSub, request.getEndDate());

            if (foundDiary.isEmpty()) {
                Diary newDiary = Diary.builder().ddate(request.getEndDate())
                    .schoolOid(school.getOid()).schoolSub(schoolSub)
                    .memberOid(request.getMemberOid()).schoolOid(request.getSchoolOid()).memo1(null)
                    .memo2(null).memo3(null).memo4(null).weather(null).registMemoid(null)
                    .updateMemoid(null).build();

                int result = diaryMapper.insertDiary(newDiary);
                if (result < 1) {
                    throw new CommonException(ExceptionCode.DIARY_FAILED_INSERT);
                }

                diary = newDiary;
            } else {
                diary = foundDiary.get();
            }

            DiaryLog entity = dl.toEntity();
            entity.setDiaryOid(diary.getOid());
            entity.setUpdateMemoid(request.getMemberOid());

            int result = diaryLogMapper.insertDiaryLog2(entity);

            if (result < 1) {
                throw new CommonException(ExceptionCode.DIARY_LOG_INSERT_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            newDiaryLogList.add(entity);

            int newDiaryLogOid = entity.getOid();

            // 일지 기록 파일 복사 저장
            FileDomain fileDomain = FileDomain.DIARY_LOG;
            List<FileRes> fileList = fileMapper.selectFileList(fileDomain.getTable(),
                fileDomain.getParentColumn(), FileType.IMAGE, dl.getOid());

            for (FileRes file : fileList) {

                String extension = fileUtils.getFileExtension(file.getName());

                FileSaveReq fileSaveReq = FileSaveReq.builder().fileDomain(fileDomain)
                    .fileType(FileType.IMAGE).parentDomainOid(newDiaryLogOid).build();

                // 파일 로드
                Resource imageFile = fileUtils.loadFile(file.getPath(), file.getName());

                List<MockMultipartFile> multipartFile = new ArrayList<>();
                try {
                    multipartFile.add(
                        new MockMultipartFile("file", file.getOriginName(), "image/" + extension,
                            imageFile.getInputStream()));
                } catch (IOException e) {
                    throw new CommonException(ExceptionCode.FILE_MOCK_DATA_GENERATE_FAILED);
                }

                // 파일 저장
                fileService.saveFile(fileSaveReq, multipartFile);
            }

            // 증상 기록 복사 저장
            List<SymptomLog> symptomLogList = symptomLogMapper.selectByDiaryLogOid(dl.getOid());

            for (SymptomLog symptomLog : symptomLogList) {
                symptomLog.setDiarylogOid(newDiaryLogOid);

                result = symptomLogMapper.insertSymptomLog2(symptomLog);

                if (result < 1) {
                    throw new CommonException(ExceptionCode.SYMPTOM_LOG_INSERT_FAILED);
                }
            }

            // 처치 기록 복사 저장
            List<TreatmentLog> treatmentLogList = treatmentLogMapper.selectByDiaryLogOid(
                dl.getOid());

            for (TreatmentLog treatmentLog : treatmentLogList) {
                treatmentLog.setDiarylogOid(newDiaryLogOid);

                result = treatmentLogMapper.insertTreatment2(treatmentLog);

                if (result < 1) {
                    throw new CommonException(ExceptionCode.TREATMENT_LOG_INSERT_FAILED);
                }
            }
        }

        // 실행 기록 저장
        for (int i = 0; i < newDiaryLogList.size(); i++) {
            DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                .diaryLogOid(diaryLogList.get(i).getOid()).memberOid(request.getMemberOid())
                .beforeOid(diaryLogList.get(i).getOid()).afterOid(newDiaryLogList.get(i).getOid())
                .type(request.getType() == MoveType.C ? RunHistoryType.DIARY_LOG_COPY
                    : RunHistoryType.DIARY_LOG_MOVE).build();

            runHistoryList.add(runHistory);
        }

        diaryLogRunHistoryService.insertHistory(runHistoryList, savedDiary.getOid());
    }

    // 일지 기록 실행 취소
    @Transactional
    public void rollbackLog(DiaryLogRollbackReq request) {

        // 유저 체크
        memberMapper.selectByOid(request.getMemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        // 마지막 기록 조회
        List<DiaryLogRunHistory> log = diaryLogRunHistoryMapper.selectLastHistory(
            request.getMemberOid(), request.getDiaryOid());

        if (log.isEmpty()) {
            throw new CommonException(ExceptionCode.DIARY_LOG_ROLL_BACK_DATA_NOT_FOUND);
        }

        switch (log.getFirst().getType()) {
            case RunHistoryType.DIARY_LOG_INSERT: // 일지 기록 생성
                for (DiaryLogRunHistory runHistory : log) {
                    diaryLogMapper.updateStateAsDelete(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.DIARY_LOG_DELETE: // 일지 기록 삭제
                for (DiaryLogRunHistory runHistory : log) {
                    diaryLogMapper.updateStateAsActive(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.DIARY_LOG_COPY: // 일지 복사
                for (DiaryLogRunHistory runHistory : log) {
                    diaryLogMapper.updateStateAsDelete(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.DIARY_LOG_MOVE:
                for (DiaryLogRunHistory runHistory : log) {
                    diaryLogMapper.updateStateAsActive(runHistory.getBeforeOid());
                    diaryLogMapper.updateStateAsDelete(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.SYMPTOM_LOG_INSERT: // 증상 추가
                for (DiaryLogRunHistory runHistory : log) {
                    symptomLogMapper.updateAsDelete(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.SYMPTOM_LOG_DELETE: // 증상 삭제
                for (DiaryLogRunHistory runHistory : log) {
                    symptomLogMapper.updateAsActive(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.SYMPTOM_LOG_UPDATE: //증상 수정
                for (DiaryLogRunHistory runHistory : log) {
                    SymptomLog symptomLog = symptomLogMapper.selectByOid(runHistory.getAfterOid())
                        .orElseThrow(
                            () -> new CommonException(ExceptionCode.SYMPTOM_LOG_NOT_FOUND));

                    symptomLog.setSymptom(runHistory.getBeforeData());

                    symptomLogMapper.updateSymptomLogContent(symptomLog);
                }
                break;
            case RunHistoryType.TREATMENT_LOG_INSERT: // 처치 추가
                for (DiaryLogRunHistory runHistory : log) {
                    treatmentLogMapper.updateAsDelete(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.TREATMENT_LOG_UPDATE: // 처치 수정
                for (DiaryLogRunHistory runHistory : log) {
                    TreatmentLog treatmentLog = treatmentLogMapper.selectByOid(
                        runHistory.getAfterOid()).orElseThrow(
                        () -> new CommonException(ExceptionCode.TREATMENT_LOG_NOT_FOUND));

                    treatmentLog.setTreatment(runHistory.getBeforeData());

                    treatmentLogMapper.updateTreatmentLogContent(treatmentLog);
                }
                break;
            case RunHistoryType.TREATMENT_LOG_DELETE: // 처치 삭제
                for (DiaryLogRunHistory runHistory : log) {
                    treatmentLogMapper.updateAsActive(runHistory.getAfterOid());
                }
                break;
            case RunHistoryType.ENTRY_TIME_UPDATE: // 입실 시간 수정
                for (DiaryLogRunHistory runHistory : log) {
                    DiaryLog diaryLog = diaryLogMapper.selectByOid(runHistory.getDiaryLogOid())
                        .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

                    diaryLogMapper.updateDiaryLog2(diaryLog.getOid(),
                        RunHistoryType.ENTRY_TIME_UPDATE.getColumn(), runHistory.getBeforeData());
                }
                break;
            case RunHistoryType.EXIT_TIME_UPDATE: // 퇴실 시간 수정
                for (DiaryLogRunHistory runHistory : log) {
                    DiaryLog diaryLog = diaryLogMapper.selectByOid(runHistory.getDiaryLogOid())
                        .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

                    diaryLogMapper.updateDiaryLog2(diaryLog.getOid(),
                        RunHistoryType.EXIT_TIME_UPDATE.getColumn(), runHistory.getBeforeData());
                }
                break;
            case RunHistoryType.PATIENT_UPDATE: // 환자 이름 수정
                for (DiaryLogRunHistory runHistory : log) {
                    DiaryLog diaryLog = diaryLogMapper.selectByOid(runHistory.getDiaryLogOid())
                        .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

                    diaryLogMapper.updateDiaryLog2(diaryLog.getOid(),
                        RunHistoryType.PATIENT_UPDATE.getColumn(), runHistory.getBeforeOid());
                }

                break;
            default:
                throw new CommonException(ExceptionCode.DIARY_LOG_ROLL_BACK_ERROR);
        }

        // 기록 삭제
        for (DiaryLogRunHistory runHistory : log) {
            diaryLogRunHistoryMapper.deleteByOid(runHistory.getOid());
        }
    }

    // 증상계통별 일계,월계,집계
    public DiaryLogStatisticRes getStatistic(DiaryLogStatisticReq request) {

        if (request.getType() == Type.D) {
            return diaryLogMapper.selectDayCount(request);
        }

        if (request.getType() == Type.M) {
            return diaryLogMapper.selectMonthCount(request);
        }

        if (request.getType() == Type.Y) {
            return diaryLogMapper.selectYearCount(request);
        }

        return null;
    }

    // 처치 및 처방 테이블 데이터 다운로드
    public byte[] downloadExcel2(DiaryLogExcelReq request) {

        long mt1 = System.currentTimeMillis();
        log.info("메인 엑셀 다운 시작 - schoolOid: {}, schoolSub: {}", request.getSchoolOid(),
            request.getSchoolSub());

        /* ===============================
         * 1. 요청값 검증
         * =============================== */
        if (request.getCustomYn() == YN.N) {
            if (request.getPrintCount() == null) {
                throw new CommonException("맞춤 인원을 선택해주세요.", HttpStatus.BAD_REQUEST);
            }
            if (request.getPrintCount() != 20 && request.getPrintCount() != 30
                && request.getPrintCount() != 60) {
                throw new CommonException("맞춤 인원 값이 잘못되었습니다.", HttpStatus.BAD_REQUEST);
            }
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        /* ===============================
         * 2. 학교 구분 유효성
         * =============================== */
        boolean subValid;
        if ("A".equals(school.getType())) {
            subValid = Arrays.asList(school.getSchoolSub().split(","))
                .contains(request.getSchoolSub().name());
        } else {
            subValid = school.getType().equals(request.getSchoolSub().name());
        }

        if (!subValid) {
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
        }

        /* ===============================
         * 3. 다이어리 & 로그 조회
         * =============================== */
        List<Diary> diaryList = diaryMapper.selectListByDate(
            DateUtils.getDateRangeInclusive(request.getStartDate(), request.getEndDate()),
            request.getSchoolOid(), request.getSchoolSub());

        if (diaryList.isEmpty()) {
            throw new CommonException("다운로드 할 기록이 없습니다.", HttpStatus.NO_CONTENT);
        }

        Map<Integer, Diary> diaryMap = diaryList.stream()
            .collect(Collectors.toMap(Diary::getOid, Function.identity()));

        // 월별로 diary_log 분리
        Map<String, List<MainDiaryLogRes>> allLogsMap = new HashMap<>();

//        for (Diary diary : diaryList) {
//            String yearMonth = DateUtils.getYearAndMonth(diary.getDdate());
//
//            List<MainDiaryLogRes> logList = diaryLogMapper.selectMainDiaryLogListOnly(
//                MainDiaryLogReq.builder().diaryOid(diary.getOid()).schoolSub(request.getSchoolSub())
//                    .hasWorker(request.getWorkerYn() == YN.Y).build());
//
//            if (!logList.isEmpty()) {
//                if (allLogsMap.get(yearMonth) == null) {
//                    allLogsMap.put(DateUtils.getYearAndMonth(diary.getDdate()), new ArrayList<>());
//                }
//
//                allLogsMap.get(yearMonth).addAll(logList);
//            }
//        }

        // diary oid 만 추출
        List<Integer> diaryOidList = diaryList.stream().map(Diary::getOid)
            .collect(Collectors.toSet()).stream().toList();

        // 모든 diary-log 조회
        List<MainDiaryLogRes> logList = diaryLogMapper.selectMainDiaryLogByDiaryList(
            MainDiaryLogReq.builder().diaryOidList(diaryOidList).schoolSub(request.getSchoolSub())
                .hasWorker(request.getWorkerYn() == YN.Y).build());

        for (MainDiaryLogRes log : logList) {
            String yearMonth = DateUtils.getYearAndMonth(log.getDate());
            allLogsMap.computeIfAbsent(yearMonth, k -> new ArrayList<>());
            allLogsMap.get(yearMonth).add(log);
        }

        // 통계 기준 데이터(시작일이 포함된 회계연도의 03/01 ~ 종료일)
        List<CountRes> allStatistics = diaryLogMapper.selectStatisticByDateRange(
            request.getSchoolOid(), request.getSchoolSub().name(),
            DateUtils.getFiscalYearStart(request.getStartDate()), request.getEndDate(),
            request.getWorkerYn() == YN.Y);

        if (allLogsMap.isEmpty()) {
            throw new CommonException("다운로드 할 기록이 없습니다.", HttpStatus.NO_CONTENT);
        }

        try {
            /* ===============================
             * 5. Workbook
             * =============================== */
            String fileName = "main_excel.xlsx";

            XSSFWorkbook workbook = new XSSFWorkbook(
                fileUtils.loadFile("/excelTemplate/", fileName).getInputStream());

            // 연월 추출
            List<String> ymList = new ArrayList<>(allLogsMap.keySet());
            Collections.sort(ymList);

            for (String ym : ymList) {

                // 해당 월 diary_log
                long t1 = System.currentTimeMillis();
                log.info("메인 엑셀 데이터 입력 시작 - schoolOid: {}, schoolSub: {}, ym: {}",
                    request.getSchoolOid(), request.getSchoolSub(), ym);

                List<MainDiaryLogRes> logs = allLogsMap.get(ym);

                if (logs.isEmpty()) {
                    continue;
                }

                // 마지막에 빈 시트 생성
                Sheet sheet = ExcelUtils.createAndGetSheet(workbook, ym);

                // 날짜 별로 기록 분리
                Map<String, List<MainDiaryLogRes>> logsByDate = new HashMap<>();
                for (MainDiaryLogRes log : logs) {
                    logsByDate.computeIfAbsent(log.getDate(), k -> new ArrayList<>());
                    logsByDate.get(log.getDate()).add(log);
                }

                int row = 0;
                List<String> dates = new ArrayList<>(logsByDate.keySet());
                Collections.sort(dates);
                for (String date : dates) {

                    List<MainDiaryLogRes> logsList = logsByDate.get(date);

                    // 장당 출력 인원
                    int printCount = 0;
                    if (request.getCustomYn() == YN.Y) {
                        // 맞춤 인원 출력의 경우
                        if (logsList.size() > 30) {
                            printCount = 60;
                        } else if (logsList.size() > 20) {
                            printCount = 30;
                        } else {
                            printCount = 20;
                        }
                    } else {
                        printCount = request.getPrintCount();
                    }

                    int templateIndex = -1;
                    if (printCount == 20) {
                        if (request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y) {
                            templateIndex = 1;
                        } else if (request.getTreaterYn() == YN.N
                            && request.getEntryTimeYn() == YN.N) {
                            templateIndex = 2;
                        } else {
                            templateIndex = 0;
                        }
                    } else if (printCount == 30) {
                        if (request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y) {
                            templateIndex = 4;
                        } else if (request.getTreaterYn() == YN.N
                            && request.getEntryTimeYn() == YN.N) {
                            templateIndex = 5;
                        } else {
                            templateIndex = 3;
                        }
                    } else {
                        if (request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y) {
                            templateIndex = 7;
                        } else if (request.getTreaterYn() == YN.N
                            && request.getEntryTimeYn() == YN.N) {
                            templateIndex = 8;
                        } else {
                            templateIndex = 6;
                        }
                    }

                    // 시간/처치자 컬럼명 결정
                    if (!(request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y)) {
                        Sheet templateSheet = workbook.getSheetAt(templateIndex);
                        if (request.getTreaterYn() == YN.Y) {
                            templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("CN"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("처치자");
                            if (printCount == 60) {
                                templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("AS"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("처치자");
                            }
                        } else if (request.getEntryTimeYn() == YN.Y) {
                            templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("CN"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("시간");
                            if (printCount == 60) {
                                templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("AS"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("시간");
                            }
                        } else {
                            templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("CN"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("");
                            if (printCount == 60) {
                                templateSheet.getRow(12).getCell(ExcelUtils.getColumnIndex("AS"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("");
                            }
                        }
                    }

                    // 헤더가 포함된 기본 템플릿
                    ExcelUtils.copyRowsWithAllStylesUnsafe(workbook, templateIndex, 0,
                        printCount == 20 ? 32 : 42, workbook.getNumberOfSheets() - 1, row);
                    ExcelUtils.insertPageBreakAboveRow(sheet, row - 1);

                    // 결재자 입력 체크
//                    checkApprovalRequest(request);

                    // 결재칸 템플릿 복사
                    if (request.getApprovalCount() != 0) {
                        int index = request.getApprovalCount() == 1 ? 11
                            : request.getApprovalCount() == 2 ? 10 : 9;
                        ExcelUtils.copyRowsWithAllStylesUnsafe(workbook, index, 0, 3,
                            workbook.getNumberOfSheets() - 1, row);
                    }

                    // print 기준 인원을 초과할 경우, 데이터 행을 추가 삽입
                    int baseSize = printCount == 60 ? 30 : printCount;
                    if (logsList.size() > printCount) {
                        int need = logsList.size() - printCount;
                        if (printCount == 60) {
                            int require = (need % 60 == 0 ? need / 60 : need / 60 + 1);
//                            ExcelUtils.insertRowCloneN(workbook,
//                                request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y
//                                    ? 7 : request.getTreaterYn() == YN.N
//                                    && request.getEntryTimeYn() == YN.N ? 8 : 6, 20, sheet,
//                                row + 20, require * 30);
                            for (int i = 1; i <= require; i++) {
                                ExcelUtils.copyRowsWithAllStylesUnsafe(workbook,
                                    request.getTreaterYn() == YN.Y
                                        && request.getEntryTimeYn() == YN.Y ? 7
                                        : request.getTreaterYn() == YN.N
                                            && request.getEntryTimeYn() == YN.N ? 8 : 6, 13, 42,
                                    workbook.getSheetIndex(sheet),
                                    row + (43 * i) - (i == 1 ? 0 : (13 * (i - 1))));
                            }
                            ExcelUtils.setRowHeightInPoints(sheet,
                                sheet.getLastRowNum() - (require * 30) + 1, sheet.getLastRowNum(),
                                (short) 40);
                            baseSize = require * 30 + 30;
                        } else if (printCount == 30) {
                            int require = (need % 30 == 0 ? need / 30 : need / 30 + 1);
//                            ExcelUtils.insertRowCloneN(workbook,
//                                request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y
//                                    ? 4 : request.getTreaterYn() == YN.N
//                                    && request.getEntryTimeYn() == YN.N ? 5 : 3, 20, sheet,
//                                row + 20, require * 30);
                            for (int i = 1; i <= require; i++) {
                                ExcelUtils.copyRowsWithAllStylesUnsafe(workbook,
                                    request.getTreaterYn() == YN.Y
                                        && request.getEntryTimeYn() == YN.Y ? 4
                                        : request.getTreaterYn() == YN.N
                                            && request.getEntryTimeYn() == YN.N ? 5 : 3, 13, 42,
                                    workbook.getSheetIndex(sheet),
                                    row + (43 * i) - (i == 1 ? 0 : (13 * (i - 1))));
                            }
                            ExcelUtils.setRowHeightInPoints(sheet,
                                sheet.getLastRowNum() - (require * 30) + 1, sheet.getLastRowNum(),
                                (short) 40);
                            baseSize = require * 30 + 30;
                        } else {
                            int require = (need % printCount == 0 ? need / printCount
                                : need / printCount + 1);
//                            ExcelUtils.insertRowCloneN(workbook,
//                                request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y
//                                    ? 1 : request.getTreaterYn() == YN.N
//                                    && request.getEntryTimeYn() == YN.N ? 2 : 0, 20, sheet,
//                                row + 20, require * printCount);
                            for (int i = 1; i <= require; i++) {
                                ExcelUtils.copyRowsWithAllStylesUnsafe(workbook,
                                    request.getTreaterYn() == YN.Y
                                        && request.getEntryTimeYn() == YN.Y ? 1
                                        : request.getTreaterYn() == YN.N
                                            && request.getEntryTimeYn() == YN.N ? 2 : 0, 13, 32,
                                    workbook.getSheetIndex(sheet),
                                    row + (33 * i) - (i == 1 ? 0 : (13 * (i - 1))));
                            }
                            ExcelUtils.setRowHeightInPoints(sheet,
                                sheet.getLastRowNum() - (require * printCount) + 1,
                                sheet.getLastRowNum(), (short) 60);
                            baseSize = require * printCount + printCount;
                        }
                    }

                    // 결재란
                    if (request.getApprovalCount() == 1) {
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("CF"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalFirst());
                    } else if (request.getApprovalCount() == 2) {
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("BT"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalFirst());
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("CF"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalSecond());
                    } else if (request.getApprovalCount() == 3) {
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("BH"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalFirst());
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("BT"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalSecond());
                        sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("CF"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellValue(request.getApprovalThird());
                    }

                    // 날짜
                    String dt = DateUtils.formatKoreanDate(date);
                    sheet.getRow(row + 3).getCell(ExcelUtils.getColumnIndex("A"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(dt);

                    // 첫번째 diary_log를 꺼내서, diary 조회
                    Diary diary = diaryMap.get(logsList.getFirst().getDiaryOid());

                    // 메모1 제목
                    sheet.getRow(row + 11).getCell(ExcelUtils.getColumnIndex("A"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(school.getMemo1Name());

                    // 메모2 제목
                    sheet.getRow(row + 11).getCell(ExcelUtils.getColumnIndex("AW"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(school.getMemo2Name());

                    // 메모1 내용
                    sheet.getRow(row + 11).getCell(ExcelUtils.getColumnIndex("L"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(diary.getMemo1());

                    // 메모2 내용
                    sheet.getRow(row + 11).getCell(ExcelUtils.getColumnIndex("BH"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(diary.getMemo2());

                    // 통계를 위한 데이터 준비
                    int dayMale = row + 5; // 일계 - 남
                    int dayFemale = row + 6; // 일계 - 여
                    int monthMale = row + 7; // 월계 - 남
                    int monthFemale = row + 8; // 월계 - 여
                    int yearMale = row + 9; // 누계 - 남
                    int yearFemale = row + 10; // 누계 - 여

                    int dayMaleSum = 0;
                    int dayFemaleSum = 0;
                    int monthMaleSum = 0;
                    int monthFemaleSum = 0;
                    int yearMaleSum = 0;
                    int yearFemaleSum = 0;

                    /**
                     * 통계
                     */

                    // 일계
//                    List<CountRes> dailyCount = diaryLogMapper.selectCount(
//                        request.getSchoolOid(),
//                        request.getSchoolSub().name(), date, date,
//                        request.getWorkerYn() == YN.Y);

                    List<CountRes> dailyCount = buildStatistics(allStatistics, date, date);

                    for (CountRes c : dailyCount) {
                        if (c.getGender().equals("M")) {
                            dayMaleSum += c.getCnt();
                            sheet.getRow(dayMale).getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        } else if (c.getGender().equals("F")) {
                            dayFemaleSum += c.getCnt();
                            sheet.getRow(dayFemale)
                                .getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        }
                    }

                    // 월계
//                    List<CountRes> monthlyCount = diaryLogMapper.selectCount(
//                        request.getSchoolOid(),
//                        request.getSchoolSub().name(), DateUtils.getFirstDayOfMonth(date),
//                        date, request.getWorkerYn() == YN.Y);

                    List<CountRes> monthlyCount = buildStatistics(allStatistics,
                        DateUtils.getFirstDayOfMonth(date), date);

                    for (CountRes c : monthlyCount) {
                        if (c.getGender().equals("M")) {
                            monthMaleSum += c.getCnt();
                            sheet.getRow(monthMale)
                                .getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        } else if (c.getGender().equals("F")) {
                            monthFemaleSum += c.getCnt();
                            sheet.getRow(monthFemale)
                                .getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        }
                    }

                    // 누계
//                    List<CountRes> yearCount = diaryLogMapper.selectCount(
//                        request.getSchoolOid(),
//                        request.getSchoolSub().name(), DateUtils.getFiscalYearStartDate(date),
//                        date, request.getWorkerYn() == YN.Y);
                    List<CountRes> yearCount = buildStatistics(allStatistics,
                        DateUtils.getFiscalYearStartDate(date), date);

                    for (CountRes c : yearCount) {
                        if (c.getGender().equals("M")) {
                            yearMaleSum += c.getCnt();
                            sheet.getRow(yearMale)
                                .getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        } else if (c.getGender().equals("F")) {
                            yearFemaleSum += c.getCnt();
                            sheet.getRow(yearFemale)
                                .getCell(getStatisticColum(c.getSymptomCategory()))
                                .setCellValue(c.getCnt());
                        }
                    }

                    // 통계 합계
                    int sumCol = getStatisticColum("sum");
                    sheet.getRow(dayMale).getCell(sumCol).setCellValue(dayMaleSum);
                    sheet.getRow(dayFemale).getCell(sumCol).setCellValue(dayFemaleSum);
                    sheet.getRow(monthMale).getCell(sumCol).setCellValue(monthMaleSum);
                    sheet.getRow(monthFemale).getCell(sumCol).setCellValue(monthFemaleSum);
                    sheet.getRow(yearMale).getCell(sumCol).setCellValue(yearMaleSum);
                    sheet.getRow(yearFemale).getCell(sumCol).setCellValue(yearFemaleSum);

                    // 데이터 입력 시작 row
                    row += 13;
                    int no = 1;
                    for (int i = 0; i < baseSize; i++) {

                        // 60장 출력 시 다음 페이지 연번 계산
                        if ((i + 1) > 30 && printCount == 60 && (i + 1) % 30 == 1) {
                            no += 30;
                        }

                        Row sheetRow = sheet.getRow(row);
                        // print 단위 row 상단에 굵은 테투리
                        if ((i + 1) % (printCount == 20 ? 20 : 30) == 1) {
                            ExcelUtils.applyThickTopBorder(sheetRow);
                            if (no != 1) {
                                ExcelUtils.insertPageBreakAboveRow(sheet, row - 1);
                            }
                        }

                        // 연번
                        sheetRow.getCell(ExcelUtils.getColumnIndex("A"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(no);

                        if (printCount == 60) {
                            sheetRow.getCell(ExcelUtils.getColumnIndex("AW"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(no + 30);
                        }

                        MainDiaryLogRes lo;
                        try {
                            lo = logsList.get(no - 1);
                        } catch (IndexOutOfBoundsException e) {
                            lo = null;
                        }

                        if (lo == null) {
                            row++;
                            no++;
                            continue;
                        }

                        // 학반
                        String gc = switch (lo.getFlag()) {
                            case "S" -> lo.getGrade() + "-" + lo.getClassName();
                            case "W" -> lo.getCategory() == null || lo.getCategory().isEmpty() ? "-"
                                : lo.getCategory().equals("T") ? "교원" : "직원";
                            case "ES" -> "외부학생";
                            default -> "기타외부인";
                        };
                        sheetRow.getCell(ExcelUtils.getColumnIndex("D"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(gc);

                        // 성명
                        sheetRow.getCell(ExcelUtils.getColumnIndex("I"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(lo.getName());

                        // 성별
                        sheetRow.getCell(ExcelUtils.getColumnIndex("O"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                            lo.getGender().equals("M") ? "남"
                                : lo.getGender().equals("F") ? "여" : lo.getGender());

                        // 병 명
                        sheetRow.getCell(ExcelUtils.getColumnIndex("Q"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                            lo.getSymptomList() == null ? ""
                                : lo.getSymptomList().stream().map(SymptomInfoRes::getName)
                                    .collect(Collectors.joining(", ")));

                        // 처치
                        sheetRow.getCell(ExcelUtils.getColumnIndex(printCount == 60 ? "W" : "AF"),
                            Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                            lo.getTreatmentList() == null ? ""
                                : lo.getTreatmentList().stream().map(TreatmentInfoRes::getTreatment)
                                    .collect(Collectors.joining(", ")));

                        // 시간 & 처치자
                        if (request.getEntryTimeYn() == YN.Y
                            && request.getTreaterYn() == YN.Y) { // 모두 포함
                            // 시간
                            sheetRow.getCell(
                                ExcelUtils.getColumnIndex(printCount == 60 ? "AO" : "CJ"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                lo.getLTime() != null ? lo.getLTime().toString().substring(0, 5)
                                    : "");

                            // 처치자
                            sheetRow.getCell(
                                    ExcelUtils.getColumnIndex(printCount == 60 ? "AS" : "CN"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .setCellValue(lo.getTreater());
                        } else if (request.getEntryTimeYn() == YN.Y
                            || request.getTreaterYn() == YN.Y) {
                            // 하나만 포함
                            sheetRow.getCell(
                                ExcelUtils.getColumnIndex(printCount == 60 ? "AS" : "CN"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                request.getEntryTimeYn() == YN.Y ? (lo.getLTime() != null
                                    ? lo.getLTime().toString().substring(0, 5) : "")
                                    : lo.getTreater());
                        }

                        // 장당 60명인 경우, 우측에 데이터도 추가
                        if (printCount == 60 && logsList.size() >= no + 30) {

                            lo = logsList.get(no - 1 + 30);

                            // 연번
                            sheetRow.getCell(ExcelUtils.getColumnIndex("AW"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(no + 30);

                            // 학반
                            gc = switch (lo.getFlag()) {
                                case "S" -> lo.getGrade() + "-" + lo.getClassName();
                                case "W" ->
                                    lo.getCategory() == null || lo.getCategory().isEmpty() ? "-"
                                        : lo.getCategory().equals("T") ? "교원" : "직원";
                                case "ES" -> lo.getGrade() + "-" + "외부학생";
                                default -> "기타외부인";
                            };
                            sheetRow.getCell(ExcelUtils.getColumnIndex("AZ"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(gc);

                            // 성명
                            sheetRow.getCell(ExcelUtils.getColumnIndex("BE"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .setCellValue(lo.getName());

                            // 성별
                            sheetRow.getCell(ExcelUtils.getColumnIndex("BK"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                lo.getGender().equals("M") ? "남"
                                    : lo.getGender().equals("F") ? "여" : lo.getGender());

                            // 병 명
                            sheetRow.getCell(ExcelUtils.getColumnIndex("BM"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                lo.getSymptomList() == null ? ""
                                    : lo.getSymptomList().stream().map(SymptomInfoRes::getName)
                                        .collect(Collectors.joining(", ")));

                            // 처치
                            sheetRow.getCell(ExcelUtils.getColumnIndex("BS"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                lo.getTreatmentList() == null ? "" : lo.getTreatmentList().stream()
                                    .map(TreatmentInfoRes::getTreatment)
                                    .collect(Collectors.joining(", ")));

                            // 시간 & 처치자
                            if (request.getEntryTimeYn() == YN.Y
                                && request.getTreaterYn() == YN.Y) { // 모두 포함
                                // 시간
                                sheetRow.getCell(ExcelUtils.getColumnIndex("CJ"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                    lo.getLTime() != null ? lo.getLTime().toString().substring(0, 5)
                                        : "");

                                // 처치자
                                sheetRow.getCell(ExcelUtils.getColumnIndex("CN"),
                                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                    .setCellValue(lo.getTreater());
                            } else if (request.getEntryTimeYn() == YN.Y
                                || request.getTreaterYn() == YN.Y) {
                                // 하나만 포함
                                sheetRow.getCell(ExcelUtils.getColumnIndex("CN"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                                    request.getEntryTimeYn() == YN.Y ? (lo.getLTime() != null
                                        ? lo.getLTime().toString().substring(0, 5) : "")
                                        : lo.getTreater());
                            }
                        }
                        row++;
                        no++;
                    }
                }

                long t2 = System.currentTimeMillis();
                log.info("메인 엑셀 데이터 입력 종료 - schoolOid: {}, schoolSub: {}, ym: {}, time: {}ms",
                    request.getSchoolOid(), request.getSchoolSub(), ym, t2 - t1);
            }

            // 기본 템플릿 시트(12개) 삭제
            for (int i = 0; i < 12; i++) {
                workbook.removeSheetAt(0);
            }

            // 인쇄 기본 설정
            ExcelUtils.setBaseSetting(workbook);

            long mt2 = System.currentTimeMillis();
            log.info("메인 엑셀 다운 종료 - schoolOid: {}, schoolSub: {}, time: {}ms",
                request.getSchoolOid(), request.getSchoolSub(), mt2 - mt1);

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("엑셀 생성 중 오류", e);
        }
    }

    // 통계 데이터 하루별로 정리
    public List<CountRes> buildStatistics(List<CountRes> list, String startDate, String endDate) {

        // 시작,종료 날짜 사이에 속하는 값만 추출
        List<CountRes> filtered = list.stream()
            .filter(e -> DateUtils.isBetweenDate(e.getDate(), startDate, endDate)).toList();

        List<CountRes> result = new ArrayList<>();

        for (String code : Constant.SC_USED.keySet()) {
            int mCount = filtered.stream()
                .filter(e -> e.getGender().equals("M") && e.getSymptomCategory().equals(code))
                .mapToInt(CountRes::getCnt).sum();
            int fCount = filtered.stream()
                .filter(e -> e.getGender().equals("F") && e.getSymptomCategory().equals(code))
                .mapToInt(CountRes::getCnt).sum();

            if (mCount > 0) {
                result.add(
                    CountRes.builder().gender("M").cnt(mCount).symptomCategory(code).build());

            }
            if (fCount > 0) {
                result.add(
                    CountRes.builder().gender("F").cnt(fCount).symptomCategory(code).build());
            }
        }
        return result;
    }

    // 결재칸 요청 정보 check\
    public void checkApprovalRequest(DiaryLogExcelReq request) {
        boolean isValid = true;
        if (request.getApprovalCount() == 1) {
            if (request.getApprovalFirst() == null || request.getApprovalFirst().isEmpty()) {
                isValid = false;
            }
        } else if (request.getApprovalCount() == 2) {
            if (request.getApprovalFirst() == null || request.getApprovalFirst().isEmpty()
                || request.getApprovalSecond() == null || request.getApprovalSecond().isEmpty()) {
                isValid = false;
            }
        } else if (request.getApprovalCount() == 3) {
            if (request.getApprovalFirst() == null || request.getApprovalFirst().isEmpty()
                || request.getApprovalSecond() == null || request.getApprovalSecond().isEmpty()
                || request.getApprovalThird() == null || request.getApprovalThird().isEmpty()) {
                isValid = false;
            }
        }

        if (!isValid) {
            throw new CommonException("결재자 정보를 입력해주세요.", HttpStatus.BAD_REQUEST);
        }
    }

    // 처치 및 처방 테이블 데이터 다운로드
    public byte[] downloadExcel(DiaryLogExcelReq request) {

        /* ===============================
         * 1. 요청값 검증
         * =============================== */
        if (request.getCustomYn() == YN.N) {
            if (request.getPrintCount() == null) {
                throw new CommonException("맞춤 인원을 선택해주세요.", HttpStatus.BAD_REQUEST);
            }
            if (request.getPrintCount() != 20 && request.getPrintCount() != 30
                && request.getPrintCount() != 60) {
                throw new CommonException("맞춤 인원 값이 잘못되었습니다.", HttpStatus.BAD_REQUEST);
            }
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        /* ===============================
         * 2. 학교 구분 유효성
         * =============================== */
        boolean subValid;
        if ("A".equals(school.getType())) {
            subValid = Arrays.asList(school.getSchoolSub().split(","))
                .contains(request.getSchoolSub().name());
        } else {
            subValid = school.getType().equals(request.getSchoolSub().name());
        }

        if (!subValid) {
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
        }

        /* ===============================
         * 3. 다이어리 & 로그 조회
         * =============================== */
        List<Diary> diaryList = diaryMapper.selectListByDate(
            DateUtils.getDateRangeInclusive(request.getStartDate(), request.getEndDate()),
            request.getSchoolOid(), request.getSchoolSub());

        Map<Integer, Diary> diaryMap = diaryList.stream()
            .collect(Collectors.toMap(Diary::getOid, Function.identity()));

        List<MainDiaryLogRes> allLogs = new ArrayList<>();
        for (Diary diary : diaryList) {
            allLogs.addAll(diaryLogMapper.selectMainDiaryLogList(
                MainDiaryLogReq.builder().diaryOid(diary.getOid()).schoolSub(request.getSchoolSub())
                    .hasWorker(request.getWorkerYn() == YN.Y).build()));
        }

        if (allLogs.isEmpty()) {
            throw new CommonException("다운로드 할 기록이 없습니다.", HttpStatus.BAD_REQUEST);
        }

        /* ===============================
         * 4. 장당 출력 인원
         * =============================== */
        int printCount = request.getCustomYn() == YN.N ? request.getPrintCount()
            : (allLogs.size() >= 60 ? 60 : allLogs.size() >= 30 ? 30 : 20);

        int baseEndRow = printCount == 20 ? 32 : 42;
        int baseSize = baseEndRow + 1;
        int contentStartRow = 6;

        try {
            /* ===============================
             * 5. Workbook
             * =============================== */
            String fileName = "보건일지_" + request.getApprovalCount() + (
                request.getTreaterYn() == YN.Y && request.getEntryTimeYn() == YN.Y ? "_all"
                    : request.getTreaterYn() == YN.N && request.getEntryTimeYn() == YN.N ? "_no"
                        : "") + ".xlsx";

            Workbook workbook = new XSSFWorkbook(
                fileUtils.loadFile("/excelTemplate/", fileName).getInputStream());

            Sheet sheet = workbook.getSheetAt(printCount == 20 ? 0 : printCount == 30 ? 1 : 2);

            /* ===============================
             * 6. 페이지 분할
             * =============================== */
            List<List<MainDiaryLogRes>> pages = DataUtils.chunk(allLogs, printCount);

            if (pages.size() > 1) {
                ExcelUtils.copyTemplateRowsRepeatedly(sheet, 0, baseEndRow, baseEndRow + 1,
                    pages.size() - 1);
            }

            List<Commcode> scCodes = commcodeMapper.selectAllByCategory("SC");

            /* ===============================
             * 7. 통계 날짜 캐시 (🔥 성능 핵심)
             * =============================== */
            Map<String, Map<String, DiaryLogStatisticRes>> statisticCacheByDate = new HashMap<>();

            /* ===============================
             * 8. 페이지 처리
             * =============================== */
            for (int pageIndex = 0; pageIndex < pages.size(); pageIndex++) {

                List<MainDiaryLogRes> pageLogs = pages.get(pageIndex);
                MainDiaryLogRes firstLog = pageLogs.get(0);
                Diary diary = diaryMap.get(firstLog.getDiaryOid());

                int offset = baseSize * pageIndex;

                /* ===== 헤더 ===== */
                sheet.getRow(3 + offset).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(DateUtils.formatKoreanDate(firstLog.getDate()));

                sheet.getRow(4 + offset).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(school.getMemo1Name());

                sheet.getRow(4 + offset).getCell(ExcelUtils.getColumnIndex("AW"),
                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(school.getMemo2Name());

                if (diary != null) {
                    sheet.getRow(4 + offset).getCell(ExcelUtils.getColumnIndex("L"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(diary.getMemo1());

                    sheet.getRow(4 + offset).getCell(ExcelUtils.getColumnIndex("BH"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(diary.getMemo2());
                }

                /* ===== 통계 (날짜 기준 캐싱) ===== */
                String statDate = firstLog.getDate();
                Map<String, DiaryLogStatisticRes> statCache = statisticCacheByDate.computeIfAbsent(
                    statDate, date -> {

                        Map<String, DiaryLogStatisticRes> map = new HashMap<>();

                        for (Commcode sc : scCodes) {
                            for (Type type : new Type[]{Type.D, Type.M, Type.Y}) {

                                map.put(type + "_" + sc.getCode(), getStatistic(
                                    DiaryLogStatisticReq.builder().schoolOid(request.getSchoolOid())
                                        .date(date) // 🔥 String 그대로
                                        .hasWorker(request.getWorkerYn() == YN.Y)
                                        .symptomOid(sc.getIdx()).type(type).build()));
                            }
                        }
                        return map;
                    });

                int dayMale = (printCount == 20 ? 27 : 37) + offset;

                int sumDM = 0, sumDF = 0, sumMM = 0, sumMF = 0, sumYM = 0, sumYF = 0;

                for (Commcode sc : scCodes) {
                    int col = getStatisticColum(sc.getCode());

                    DiaryLogStatisticRes d = statCache.get("D_" + sc.getCode());
                    DiaryLogStatisticRes m = statCache.get("M_" + sc.getCode());
                    DiaryLogStatisticRes y = statCache.get("Y_" + sc.getCode());

                    sheet.getRow(dayMale).getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(d.getMCount());
                    sheet.getRow(dayMale + 1)
                        .getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(d.getFCount());
                    sheet.getRow(dayMale + 2)
                        .getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(m.getMCount());
                    sheet.getRow(dayMale + 3)
                        .getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(m.getFCount());
                    sheet.getRow(dayMale + 4)
                        .getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(y.getMCount());
                    sheet.getRow(dayMale + 5)
                        .getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(y.getFCount());

                    sumDM += d.getMCount();
                    sumDF += d.getFCount();
                    sumMM += m.getMCount();
                    sumMF += m.getFCount();
                    sumYM += y.getMCount();
                    sumYF += y.getFCount();
                }

                int sumCol = getStatisticColum("sum");
                sheet.getRow(dayMale).getCell(sumCol).setCellValue(sumDM);
                sheet.getRow(dayMale + 1).getCell(sumCol).setCellValue(sumDF);
                sheet.getRow(dayMale + 2).getCell(sumCol).setCellValue(sumMM);
                sheet.getRow(dayMale + 3).getCell(sumCol).setCellValue(sumMF);
                sheet.getRow(dayMale + 4).getCell(sumCol).setCellValue(sumYM);
                sheet.getRow(dayMale + 5).getCell(sumCol).setCellValue(sumYF);

                /* ===== 로그 (60명 좌/우) ===== */
                int baseRow = contentStartRow + offset;

                for (int i = 0; i < pageLogs.size(); i++) {

                    MainDiaryLogRes log = pageLogs.get(i);

                    boolean isRight = (printCount == 60 && i >= 30);
                    int rowOffset = printCount == 60 ? (i % 30) : i;
                    int rowIdx = baseRow + rowOffset;

                    Row row = sheet.getRow(rowIdx);
                    if (row == null) {
                        row = sheet.createRow(rowIdx);
                    }

                    int colNo = isRight ? ExcelUtils.getColumnIndex("BA") : 0;
                    int colCls =
                        isRight ? ExcelUtils.getColumnIndex("BD") : ExcelUtils.getColumnIndex("D");
                    int colName =
                        isRight ? ExcelUtils.getColumnIndex("BI") : ExcelUtils.getColumnIndex("I");
                    int colSex =
                        isRight ? ExcelUtils.getColumnIndex("BO") : ExcelUtils.getColumnIndex("O");
                    int colSym =
                        isRight ? ExcelUtils.getColumnIndex("BQ") : ExcelUtils.getColumnIndex("Q");
                    int colTre =
                        isRight ? ExcelUtils.getColumnIndex("BW") : ExcelUtils.getColumnIndex("W");

                    String symptomText = log.getSymptomList() == null ? ""
                        : log.getSymptomList().stream().map(SymptomInfoRes::getName)
                            .collect(Collectors.joining(", "));

                    String treatmentText = log.getTreatmentList() == null ? ""
                        : log.getTreatmentList().stream().map(TreatmentInfoRes::getTreatment)
                            .collect(Collectors.joining(", "));

                    row.getCell(colNo, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(i + 1);
                    row.getCell(colCls, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(log.getGrade() + " - " + log.getClassName());
                    row.getCell(colName, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(log.getName());
                    row.getCell(colSex, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                        "M".equals(log.getGender()) ? "남"
                            : "F".equals(log.getGender()) ? "여" : "기타");
                    row.getCell(colSym, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(symptomText);
                    row.getCell(colTre, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(treatmentText);
                }
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }

        } catch (Exception e) {
            throw new RuntimeException("엑셀 생성 중 오류", e);
        }
    }

    // 보건이용기록 엑셀
    public byte[] downloadExcelByHistory(TreatmentHistoryReq request, PaginationReq paginationReq) {

        TreatmentHistoryRes history = findTreatmentHistory(request, paginationReq);

        try {
            String fileName = "보건이용기록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학생 정보
            StringBuilder sb = new StringBuilder();
            if (history.getFlag().equals("W")) {
                sb.append("[교직원] "); // 교직원
            } else if (history.getFlag().equals("EP")) {
                sb.append("[기타외부인] ");
            } else {
                sb.append("[").append(history.getGrade()).append("-")
                    .append(history.getFlag().equals("ES") ? "외부학생" : history.getClassName())
                    .append("] "); // 학년-반
            }
            sb.append(history.getName()); // 이름
            sb.append(" 보건이용기록");

            sheet.getRow(0).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 건상상태 & 주의사항
            boolean healthMemo = false;
            if (history.getHealthMemo() != null && !history.getHealthMemo().isEmpty()) {
                healthMemo = true;
                sb.setLength(0);
                sb.append("건강상태: ").append(history.getHealthMemo());
                sheet.getRow(1).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(sb.toString());
            }

            if (history.getCaution() != null && !history.getCaution().isEmpty()) {
                sb.setLength(0);
                sb.append("주의사항: ").append(history.getCaution());
                sheet.getRow(healthMemo ? 2 : 1)
                    .getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(sb.toString());
            }

            int row = 4;
            for (int i = 1; i <= history.getTreatmentHistory().size(); i++) {

                DiaryLogSummaryRes res = history.getTreatmentHistory().get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 4) {
                    for (int j = 0; j <= 4; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(history.getTreatmentHistory().size() - i + 1);

                // 일시
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(res.getDate() + " " + DateUtils.removeSeconds(res.getLTime()));

                // 증상
                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(res.getSymptoms());

                // 처치 및 처방
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(res.getTreatments());

                // 처치자
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(res.getTreater());

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 보건실 이용 햔황 테이블 내용 엑셀 다운로드
    public byte[] downloadExcelByStatus(DiaryStatusListReq request) {

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        List<DiaryStatusListRes> statusList = findStatusList(request);

        // 증상 계통 이름 목록 추출

        if (statusList.isEmpty()) {
            throw new CommonException(ExceptionCode.DIARY_LOG_STATUS_LIST_EMPTY);
        }

        try {
            String fileName = "보건실_이용현황_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            StringBuilder schoolInfo = new StringBuilder();
            schoolInfo.append("학교명 : ").append(school.getSchoolName());

            if (request.getSchoolSub() != null) {
                schoolInfo.append("(").append(request.getSchoolSub().getDescription()).append(")");
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(schoolInfo.toString());

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += request.getStartDate() + " - " + request.getEndDate();
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            int row = 5;
            for (int i = 1; i <= statusList.size(); i++) {

                DiaryStatusListRes diaryStatus = statusList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 7; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

//                // 개인번호
//                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
//                    .setCellValue(diaryStatus.getPersonalNumber());

                // 학년-반
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    !diaryStatus.getFlag().equals("W") ?
                        diaryStatus.getGrade() != null && diaryStatus.getClassName() != null ?
                            diaryStatus.getGrade() + " - " + diaryStatus.getClassName() : ""
                        : diaryStatus.getCategory().equals("T") ? "교원" : "직원");

                // 이름/성별
                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    diaryStatus.getName() + "/" + (diaryStatus.getGender().equals("M") ? "남성"
                        : diaryStatus.getGender().equals("F") ? "여성" : "기타"));

                // 증상
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(diaryStatus.getSymptom());

                // 처치
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(diaryStatus.getTreatment());

                // 일시
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    diaryStatus.getDdate() + " " + (diaryStatus.getLTime() != null
                        ? diaryStatus.getLTime().substring(0, 5) : ""));

                // 작성자
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(String.valueOf(diaryStatus.getAuthor()));

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 과거 처치 기록의 실제 행 번호 조회
    public int findHistoryOrderNo(int diaryOid, int diaryLogOid) {

        Diary diary = diaryMapper.selectByOid(diaryOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(diary.getSchoolOid());

        return diaryLogMapper.selectHistoryOrderNo(diaryOid, diaryLogOid);
    }

    private int getStatisticColum(String code) {
        return switch (code) {
            case "A" -> ExcelUtils.getColumnIndex("L");
            case "B" -> ExcelUtils.getColumnIndex("Q");
            case "C" -> ExcelUtils.getColumnIndex("V");
            case "D" -> ExcelUtils.getColumnIndex("AA");
            case "E" -> ExcelUtils.getColumnIndex("AF");
            case "F" -> ExcelUtils.getColumnIndex("AK");
            case "G" -> ExcelUtils.getColumnIndex("AY");
            case "H" -> ExcelUtils.getColumnIndex("BD");
            case "I" -> ExcelUtils.getColumnIndex("BX");
            case "J" -> ExcelUtils.getColumnIndex("BI");
            case "K" -> ExcelUtils.getColumnIndex("BN");
            case "L" -> ExcelUtils.getColumnIndex("BS");
            case "M" -> ExcelUtils.getColumnIndex("CC");
            case "N" -> ExcelUtils.getColumnIndex("CH");
            case "O" -> ExcelUtils.getColumnIndex("AT");
            case "P" -> ExcelUtils.getColumnIndex("AP");
            case "sum" -> ExcelUtils.getColumnIndex("CM"); //합계
            default -> 0;
        };
    }

    // 타사 보건일지 이관
    @Transactional
    public void transferDiaryLog(TransferReq request, AuthenticationObject ao) {
        switch (request.getType()) {
            case OtherInst.GYUTAE: // 규태맘
                if (request.getGyutaeCount() == null || (request.getGyutaeCount() != 20
                    && request.getGyutaeCount() != 30 && request.getGyutaeCount() != 60)) {
                    throw new CommonException("규태맘 보건일지 출력 기준 인원 (20, 30 ,60)을 선택해주세요.",
                        HttpStatus.BAD_REQUEST);
                }
                transferGyutae(request, false, ao); // 1~30

                if (request.getGyutaeCount() == 60) {
                    transferGyutae(request, true, ao); // 31~60
                }
                break;
            case OtherInst.SMILE: // 스마일보건
                if (request.getHasSmileTime() == null) {
                    throw new CommonException("스마일보건 보건일지 시간 표시 여부를 선택해주세요.",
                        HttpStatus.BAD_REQUEST);
                }

                if (request.getHasSmileTime()) {
                    transferSmileHasTime(request, true, ao);
                } else {
                    transferSmileNotHasTime(request, false, ao);
                }

                break;
            case OtherInst.SCHOOL_DOCTOR: // 닥터스쿨

                break;
            default: // 윤소프트
        }
    }

// 규태맘 보건일지

    /**
     * @param request  req dto
     * @param isSecond 60명 기준의 경우, 31연번 순서 인지 여부
     * @param ao       Authentication 객체
     */
    @Transactional
    public void transferGyutae(TransferReq request, boolean isSecond, AuthenticationObject ao) {

        List<TransferVO> list = new ArrayList<>();

        try (InputStream is = request.getFile()
            .getInputStream(); Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            // 60명 기준 양식 체크
            if (request.getGyutaeCount() == 60) {
                if (sheet.getRow(6) != null) {
                    String cellValue = ExcelUtils.getStringCellValue(
                        sheet.getRow(6).getCell(ExcelUtils.getColumnIndex("R")));

                    if (!cellValue.equals("연번")) {
                        throw new CommonException("출력 인원 60명 기준 양식이 아닙니다.", HttpStatus.BAD_REQUEST);
                    }
                }
            } else {
                if (sheet.getRow(6) != null) {
                    String cellValue = ExcelUtils.getStringCellValue(
                        sheet.getRow(6).getCell(ExcelUtils.getColumnIndex("R")));

                    if (cellValue.equals("연번")) {
                        throw new CommonException("출력 인원 20/30명 기준 양식이 아닙니다.",
                            HttpStatus.BAD_REQUEST);
                    }
                }
            }

            int height = 45;
            int rowIndex = 3;

            while (sheet.getRow(rowIndex) != null) {

                TransferVO vo = new TransferVO();
                if (vo.getData() == null) {
                    vo.setData(new ArrayList<>());
                }

                // 날짜
                String date = ExcelUtils.getStringCellValue(
                    sheet.getRow(rowIndex).getCell(ExcelUtils.getColumnIndex("B")));

                if (date.trim().isEmpty()) {
                    break;
                }

                String replaceDate = date.replaceAll("\\s+", ""); // 공백 제거 → "2024년9월9일월요일"

                Pattern pattern = Pattern.compile("(\\d{4})년(\\d{1,2})월(\\d{1,2})일");
                Matcher matcher = pattern.matcher(replaceDate);

                if (matcher.find()) {
                    int year = Integer.parseInt(matcher.group(1));
                    int month = Integer.parseInt(matcher.group(2));
                    int day = Integer.parseInt(matcher.group(3));

                    replaceDate = String.format("%04d-%02d-%02d", year, month, day);
                }

                if (!DateUtils.isValidDate(replaceDate)) {
                    throw new CommonException("유효하지 않은 날짜 입니다. : " + date, HttpStatus.BAD_REQUEST);
                }

                // diary 세팅
                vo.setDiarySaveReq(DiarySaveReq.builder().memberOid(ao.getMember().getOid())
                    .schoolOid(request.getSchoolOid()).schoolSub(request.getSchoolSub().name())
                    .date(replaceDate).build());

                // 처치 기록 행 수
                int treatRows = request.getGyutaeCount() == 60 ? 30 : request.getGyutaeCount();

                for (int r = rowIndex + 4; r <= rowIndex + 4 + treatRows - 1; r++) {
                    Row row = sheet.getRow(r);
                    if (row == null) {
                        continue;
                    }

                    // 학년-반
                    String gradeClass = ExcelUtils.getStringCellValue(row.getCell(
                        ExcelUtils.getColumnIndex(
                            request.getGyutaeCount() != 60 ? "F" : isSecond ? "S" : "D")));

                    // 이름
                    String name = ExcelUtils.getStringCellValue(row.getCell(
                        ExcelUtils.getColumnIndex(
                            request.getGyutaeCount() != 60 ? "I" : isSecond ? "V" : "G")));

                    // 성별
                    String gender = ExcelUtils.getStringCellValue(row.getCell(
                        ExcelUtils.getColumnIndex(
                            request.getGyutaeCount() != 60 ? "M" : isSecond ? "Z" : "J")));

                    // 증상
                    String symptom = ExcelUtils.getStringCellValue(row.getCell(
                        ExcelUtils.getColumnIndex(
                            request.getGyutaeCount() != 60 ? "N" : isSecond ? "AA" : "K")));

                    // 처치
                    String treatment = ExcelUtils.getStringCellValue(row.getCell(
                        ExcelUtils.getColumnIndex(
                            request.getGyutaeCount() != 60 ? "R" : isSecond ? "AD" : "M")));

                    String time = null;
                    if (!StringProcessingUtils.isBlankOrNull(treatment)) {
                        Map<String, String> map = parseTextAndTime(treatment);
                        treatment = map.get("text");
                        time = map.get("time");
                    }

                    boolean allEmpty = Stream.of(gradeClass, name, gender)
                        .allMatch(StringProcessingUtils::isBlankOrNull);

                    if (allEmpty) {
                        break;
                    }

                    if (gradeClass.equals("이하빈칸")) {
                        break;
                    }

                    // ------------------ 누락 체크 ------------------
                    if (StringProcessingUtils.isBlankOrNull(gradeClass)) {
                        throw new CommonException(r + 1 + "행 학년-반 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (gradeClass.split("-").length != 2) {
                        throw new CommonException(r + 1 + "행 학년-반 데이터가 잘못되었습니다.\n(ex, 1-2)",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (StringProcessingUtils.isBlankOrNull(name)) {
                        throw new CommonException(r + 1 + "행 이름 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (StringProcessingUtils.isBlankOrNull(gender)) {
                        throw new CommonException(r + 1 + "행 성별 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (!StringProcessingUtils.isBlankOrNull(treatment)
                        && treatment.length() > 1000) {
                        throw new CommonException(r + 1 + "행 처치 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (!StringProcessingUtils.isBlankOrNull(symptom) && symptom.length() > 1000) {
                        throw new CommonException(r + 1 + "행 증상 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    String[] gradeClassSplit = gradeClass.split("-");

                    Data data = new Data();

                    // 학년/반/이름으로 조회 후 없으면 생성
                    Student student = studentMapper.selectBySchoolYearGradeClassName(
                        request.getSchoolOid(), request.getSchoolSub().name(),
                        DateUtils.getFiscalYearStartDate(replaceDate).substring(0, 4),
                        gradeClass.split("-")[0].trim(), gradeClass.split("-")[1].trim(),
                        name.trim()).orElse(null);

                    if (student == null) {
                        student = new Student();
                        student.setYear(replaceDate.substring(0, 4));
                        student.setGrade(gradeClassSplit[0]);
                        student.setClassName(gradeClassSplit[1]);
                        student.setName(name);
                        student.setGender(
                            gender.equals("남") ? "M" : gender.equals("여") ? "F" : "E");
                        student.setTocareYn("N");
                        student.setSpecialYn("N");
                        student.setSchoolOid(request.getSchoolOid());
                        student.setSchoolSub(request.getSchoolSub().name());
                        student.setStdidfyNo("");
                        student.setRegistMemoid(ao.getMember().getOid());
                        student.setUpdateMemoid(ao.getMember().getOid());
                        student.setTransferedYn("N");

                        studentMapper.insertStudent(student);
                    }

                    data.setStudent(student);

                    // 일지 기록 생성
                    DiaryLog diaryLog = DiaryLog.builder().flag("S").lTime(time)
                        .registMemoid(ao.getMember().getOid()).updateMemoid(ao.getMember().getOid())
                        .dbsts("A").build();

                    data.setDiaryLog(diaryLog);

                    // 증상 기록 생성
                    if (!StringProcessingUtils.isBlankOrNull(symptom)) {
                        SymptomLog symptomLog = SymptomLog.builder().symptomOid(29).sympCatcode("N")
                            .symptom(symptom).registMemoid(ao.getMember().getOid())
                            .updateMemoid(ao.getMember().getOid()).dbsts("A").build();

                        data.setSymptomLog(symptomLog);
                    }

                    // 처치 기록 생성
                    if (!StringProcessingUtils.isBlankOrNull(treatment)) {
                        TreatmentLog treatmentLog = TreatmentLog.builder().treatment(treatment)
                            .dbsts("A").registMemoid(ao.getMember().getOid())
                            .updateMemoid(ao.getMember().getOid()).treatCd("Z").build();

                        data.setTreatmentLog(treatmentLog);
                    }

                    // 학생,증상,처치 묶음 세팅
                    vo.getData().add(data);
                }

                list.add(vo);
                rowIndex += height;
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException(e);
        }

        for (TransferVO vo : list) {

            int diaryOid = 0;
            // 일지 insert

            Diary foundDiary = diaryMapper.selectByDate(
                    DiaryReq.builder().schoolSub(request.getSchoolSub().name())
                        .schoolOid(request.getSchoolOid()).date(vo.getDiarySaveReq().getDate()).build())
                .orElse(null);

            if (foundDiary == null) {
                DiarySaveRes diarySaveRes = diaryService.saveDiary(vo.getDiarySaveReq());
                diaryOid = diarySaveRes.getDiaryOid();
            } else {
                diaryOid = foundDiary.getOid();
            }

            for (Data data : vo.getData()) {

                // 일지 기록 insert
                data.getDiaryLog().setDiaryOid(diaryOid);
                data.getDiaryLog().setPatientOid(data.getStudent().getOid());

                diaryLogMapper.insertDiaryLog2(data.getDiaryLog());

                // 증상 insert
                if (data.getSymptomLog() != null) {
                    data.getSymptomLog().setDiarylogOid(data.getDiaryLog().getOid());
                    data.getSymptomLog().setHandwritingYn(YN.Y);

                    symptomLogMapper.insertSymptomLog2(data.getSymptomLog());
                }

                // 처치 insert
                if (data.getTreatmentLog() != null) {
                    data.getTreatmentLog().setDiarylogOid(data.getDiaryLog().getOid());
                    data.getTreatmentLog().setHandwritingYn(YN.Y);

                    treatmentLogMapper.insertTreatment2(data.getTreatmentLog());
                }
            }
        }
    }

    private Map<String, String> parseTextAndTime(String input) {

        Map<String, String> result = new HashMap<>();
        result.put("text", input);
        result.put("time", null);

        if (input == null) {
            return result;
        }

        Pattern pattern = Pattern.compile("^(.*)\\((\\d{2}:\\d{2})\\)$");
        Matcher matcher = pattern.matcher(input.trim());

        if (matcher.matches()) {
            result.put("text", matcher.group(1).trim());
            result.put("time", matcher.group(2));
        }

        return result;
    }

    // 스마일보건 보건일지 - 시간 미포함
    @Transactional
    public void transferSmileNotHasTime(TransferReq request, boolean hasTime,
        AuthenticationObject ao) {

        List<TransferVO> list = new ArrayList<>();

        try (InputStream is = request.getFile()
            .getInputStream(); Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            // 양식 체크
            if (sheet.getRow(8) != null) {
                String cellValue = ExcelUtils.getStringCellValue(
                    sheet.getRow(8).getCell(ExcelUtils.getColumnIndex("AG")));

                if (cellValue.equals("입실")) {
                    throw new CommonException("시간 미표시 기준 양식이 아닙니다.", HttpStatus.BAD_REQUEST);
                }
            }

            int height = 45;
            int rowIndex = 3;

            while (sheet.getRow(rowIndex) != null) {

                TransferVO vo = new TransferVO();
                if (vo.getData() == null) {
                    vo.setData(new ArrayList<>());
                }

                // 날짜
                String date = ExcelUtils.getStringCellValue(
                    sheet.getRow(rowIndex).getCell(ExcelUtils.getColumnIndex("B")));

                if (date == null) {
                    break;
                }

                if (!DateUtils.isValidDate(date.trim().substring(0, 10))) {
                    throw new CommonException("유효하지 않은 날짜 입니다. : " + date, HttpStatus.BAD_REQUEST);
                }

                date = date.split(" ")[0];

                // diary 세팅
                vo.setDiarySaveReq(DiarySaveReq.builder().memberOid(ao.getMember().getOid())
                    .schoolOid(request.getSchoolOid()).schoolSub(request.getSchoolSub().name())
                    .date(date.split(" ")[0]).build());

                // 처치자
                String treater = ExcelUtils.getStringCellValue(
                    sheet.getRow(rowIndex).getCell(ExcelUtils.getColumnIndex("S")));

                // 처치 기록 행 수
                int treatRows = 35;

                for (int r = rowIndex + 7; r <= rowIndex + treatRows - 1; r++) {
                    Row row = sheet.getRow(r);
                    if (row == null) {
                        continue;
                    }

                    // 이름
                    String name = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "E" : "D")));

                    // 학년-반
                    String gradeClass = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "H" : "G")));

                    // 성별
                    String gender = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "K" : "J")));

                    // 번호
                    String stdNo = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "J" : "I")));

                    // 증상
                    String symptom = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "L" : "K")));

                    // 처치
                    String treatment = ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex(hasTime ? "P" : "S")));

                    // 입실 시간
                    String lTime = hasTime ? ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex("AG"))) : null;

                    // 퇴실 시간
                    String exitTime = hasTime ? ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex("AI"))) : null;

                    // 내용 상세
                    String memo = hasTime ? ExcelUtils.getStringCellValue(
                        row.getCell(ExcelUtils.getColumnIndex("W"))) : null;

                    boolean allEmpty =
                        hasTime ? Stream.of(gradeClass, name, gender, lTime, exitTime, memo)
                            .allMatch(StringProcessingUtils::isBlankOrNull)
                            : Stream.of(gradeClass, name, gender)
                                .allMatch(StringProcessingUtils::isBlankOrNull);

                    if (allEmpty) {
                        break;
                    }

                    // ------------------ 누락 체크 ------------------
                    if (StringProcessingUtils.isBlankOrNull(name)) {
                        throw new CommonException(r + 1 + "행 이름 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (StringProcessingUtils.isBlankOrNull(gradeClass)) {
                        throw new CommonException(r + 1 + "행 학년-반 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (gradeClass.split("-").length != 2) {
                        throw new CommonException(r + 1 + "행 학년-반 데이터가 잘못되었습니다.\n(ex, 1-2)",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (StringProcessingUtils.isBlankOrNull(gender)) {
                        throw new CommonException(r + 1 + "행 성별 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (StringProcessingUtils.isBlankOrNull(stdNo)) {
                        throw new CommonException(r + 1 + "행 번호 데이터가 누락되었습니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (!StringProcessingUtils.isBlankOrNull(treatment)
                        && treatment.length() > 1000) {
                        throw new CommonException(r + 1 + "행 처치 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                            HttpStatus.BAD_REQUEST);
                    }

                    if (!StringProcessingUtils.isBlankOrNull(symptom) && symptom.length() > 1000) {
                        throw new CommonException(r + 1 + "행 증상 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                            HttpStatus.BAD_REQUEST);
                    }

//                    if (StringProcessingUtils.isBlankOrNull(symptom)) {
//                        throw new CommonException(rowIndex + 1 + "행 증상 데이터가 누락되었습니다.",
//                            HttpStatus.BAD_REQUEST);
//                    }
//
//                    if (StringProcessingUtils.isBlankOrNull(treatment)) {
//                        throw new CommonException(rowIndex + 1 + "행 처치 데이터가 누락되었습니다.",
//                            HttpStatus.BAD_REQUEST);
//                    }

                    String[] gradeClassSplit = gradeClass.split("-");

                    Data data = new Data();

                    // 학년/반/이름으로 조회 후 없으면 생성
                    Student student = studentMapper.selectBySchoolYearGradeClassName(
                        request.getSchoolOid(), request.getSchoolSub().name(),
                        DateUtils.getFiscalYearStartDate(date).substring(0, 4),
                        gradeClass.split("-")[0].trim(), gradeClass.split("-")[1].trim(),
                        name.trim()).orElse(null);

                    if (student == null) {
                        student = new Student();
                        student.setYear(DateUtils.getFiscalYearStartDate(date).substring(0, 4));
                        student.setGrade(gradeClassSplit[0]);
                        student.setClassName(gradeClassSplit[1]);
                        student.setName(name);
                        student.setGender(
                            gender.equals("남") ? "M" : gender.equals("여") ? "F" : "E");
                        student.setTocareYn("N");
                        student.setSpecialYn("N");
                        student.setSchoolOid(request.getSchoolOid());
                        student.setSchoolSub(request.getSchoolSub().name());
                        student.setStdidfyNo("");
                        student.setStdNo(stdNo);
                        student.setRegistMemoid(ao.getMember().getOid());
                        student.setUpdateMemoid(ao.getMember().getOid());
                        student.setTransferedYn("N");

                        studentMapper.insertStudent(student);
                    }

                    data.setStudent(student);

                    // 일지 기록 생성
                    DiaryLog diaryLog = DiaryLog.builder().flag("S").treater(treater)
                        .lTime(hasTime && lTime != null ? lTime : null)
                        .exitTime(hasTime && exitTime != null ? exitTime : null)
                        .registMemoid(ao.getMember().getOid()).updateMemoid(ao.getMember().getOid())
                        .dbsts("A").build();

                    data.setDiaryLog(diaryLog);

                    // 증상 기록 생성
                    if (!StringProcessingUtils.isBlankOrNull(symptom)) {
                        SymptomLog symptomLog = SymptomLog.builder().symptomOid(29).sympCatcode("N")
                            .symptom(symptom).registMemoid(ao.getMember().getOid())
                            .updateMemoid(ao.getMember().getOid()).dbsts("A").build();

                        data.setSymptomLog(symptomLog);
                    }

                    // 처치 기록 생성
                    if (!StringProcessingUtils.isBlankOrNull(treatment)) {
                        TreatmentLog treatmentLog = TreatmentLog.builder().treatment(
                                StringProcessingUtils.isBlankOrNull(memo) ? treatment
                                    : treatment + "(" + memo + ")").dbsts("A")
                            .registMemoid(ao.getMember().getOid())
                            .updateMemoid(ao.getMember().getOid()).treatCd("Z").build();

                        data.setTreatmentLog(treatmentLog);
                    }

                    // 학생,증상,처치 묶음 세팅
                    vo.getData().add(data);
                }

                list.add(vo);
                rowIndex += height; // 다음 세트로 이동 (44행 + 2행 간격)
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException(e);
        }

        for (TransferVO vo : list) {

            int diaryOid = 0;
            // 일지 insert

            Diary foundDiary = diaryMapper.selectByDate(
                    DiaryReq.builder().schoolSub(request.getSchoolSub().name())
                        .schoolOid(request.getSchoolOid()).date(vo.getDiarySaveReq().getDate()).build())
                .orElse(null);

            if (foundDiary == null) {
                DiarySaveRes diarySaveRes = diaryService.saveDiary(vo.getDiarySaveReq());
                diaryOid = diarySaveRes.getDiaryOid();
            } else {
                diaryOid = foundDiary.getOid();
            }

            for (Data data : vo.getData()) {

                // 일지 기록 insert
                data.getDiaryLog().setDiaryOid(diaryOid);
                data.getDiaryLog().setPatientOid(data.getStudent().getOid());

                diaryLogMapper.insertDiaryLog2(data.getDiaryLog());

                // 증상 insert
                if (data.getSymptomLog() != null) {
                    data.getSymptomLog().setDiarylogOid(data.getDiaryLog().getOid());
                    data.getSymptomLog().setHandwritingYn(YN.Y);

                    symptomLogMapper.insertSymptomLog2(data.getSymptomLog());
                }

                // 처치 insert
                if (data.getTreatmentLog() != null) {
                    data.getTreatmentLog().setDiarylogOid(data.getDiaryLog().getOid());
                    data.getTreatmentLog().setHandwritingYn(YN.Y);

                    treatmentLogMapper.insertTreatment2(data.getTreatmentLog());
                }
            }
        }
    }

    @Transactional
    public void transferSmileHasTime(TransferReq request, boolean hasTime,
        AuthenticationObject ao) {

        List<TransferVO> list = new ArrayList<>();

        TransferVO vo = new TransferVO();

        try (InputStream is = request.getFile()
            .getInputStream(); Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            // 양식 체크
            if (sheet.getRow(8) != null) {
                String cellValue = ExcelUtils.getStringCellValue(
                    sheet.getRow(8).getCell(ExcelUtils.getColumnIndex("AG")));

                if (!cellValue.equals("입실")) {
                    throw new CommonException("시간 표시 기준 양식이 아닙니다.", HttpStatus.BAD_REQUEST);
                }
            }

            int height = 45;
            int rowIndex = 2;

            if (vo.getData() == null) {
                vo.setData(new ArrayList<>());
            }

            // 날짜
            String date = ExcelUtils.getStringCellValue(
                sheet.getRow(rowIndex).getCell(ExcelUtils.getColumnIndex("C")));

            if (!DateUtils.isValidDate(DateUtils.convertCommaDate(date.split("\\(")[0]))) {
                throw new CommonException("유효하지 않은 날짜 입니다. : " + date, HttpStatus.BAD_REQUEST);
            }

            date = DateUtils.convertCommaDate(date.split("\\(")[0]);

            // diary 세팅
            vo.setDiarySaveReq(DiarySaveReq.builder().memberOid(ao.getMember().getOid())
                .schoolOid(request.getSchoolOid()).schoolSub(request.getSchoolSub().name())
                .date(date).build());

            // 처치자
            String treater = ExcelUtils.getStringCellValue(
                sheet.getRow(rowIndex).getCell(ExcelUtils.getColumnIndex("T")));

            rowIndex = 9;

            while (sheet.getRow(rowIndex) != null) {

                Row row = sheet.getRow(rowIndex);
                if (row == null) {
                    break;
                }

                // 이름
                String name = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("E")));

                // 학년-반
                String gradeClass = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("H")));

                // 번호
                String stdNo = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("J")));

                // 성별
                String gender = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("K")));

                // 증상
                String symptom = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("L")));

                // 처치
                String treatment = ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("T")));

                // 입실 시간
                String lTime = hasTime ? ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("AG"))) : null;

                // 퇴실 시간
                String exitTime = hasTime ? ExcelUtils.getStringCellValue(
                    row.getCell(ExcelUtils.getColumnIndex("AI"))) : null;

                boolean allEmpty = hasTime ? Stream.of(gradeClass, name, gender, lTime, exitTime)
                    .allMatch(StringProcessingUtils::isBlankOrNull)
                    : Stream.of(gradeClass, name, gender)
                        .allMatch(StringProcessingUtils::isBlankOrNull);

                if (allEmpty) {
                    break;
                }

                // ------------------ 누락 체크 ------------------
                if (StringProcessingUtils.isBlankOrNull(name)) {
                    throw new CommonException(rowIndex + 1 + "행 이름 데이터가 누락되었습니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(gradeClass)) {
                    throw new CommonException(rowIndex + 1 + "행 학년-반 데이터가 누락되었습니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (gradeClass.split("-").length != 2) {
                    throw new CommonException(
                        rowIndex + 1 + "행 학년-반 데이터가 잘못되었습니다.\n'1-2' 형태를 지켜주세요.",
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(gender)) {
                    throw new CommonException(rowIndex + 1 + "행 성별 데이터가 누락되었습니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (!gender.equals("남") && !gender.equals("여")) {
                    throw new CommonException(
                        rowIndex + 1 + "행 성별 데이터가 잘못되었습니다.\n '남' 또는 '여' 만 가능합니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(stdNo)) {
                    throw new CommonException(rowIndex + 1 + "행 번호 데이터가 누락되었습니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (lTime != null && !lTime.isEmpty()) {

                    if (!lTime.matches(RegexPatterns.HOUR_MINUTE)) {
                        throw new CommonException(
                            rowIndex + 1 + "행 입실시간 데이터가 잘못되었습니다.\nMM:SS 형태를 지켜주세요.",
                            HttpStatus.BAD_REQUEST);
                    }
                }

                if (exitTime != null && !exitTime.isEmpty()) {

                    if (!exitTime.matches(RegexPatterns.HOUR_MINUTE)) {
                        throw new CommonException(
                            rowIndex + 1 + "행 퇴실시간 데이터가 잘못되었습니다.\nMM:SS 형태를 지켜주세요.",
                            HttpStatus.BAD_REQUEST);
                    }
                }

                if (!StringProcessingUtils.isBlankOrNull(treatment) && treatment.length() > 1000) {
                    throw new CommonException(
                        rowIndex + 1 + "행 처치 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                        HttpStatus.BAD_REQUEST);
                }

                if (!StringProcessingUtils.isBlankOrNull(symptom) && symptom.length() > 1000) {
                    throw new CommonException(
                        rowIndex + 1 + "행 증상 데이터가 잘못되었습니다.\n최대 1000자 까지 가능합니다.",
                        HttpStatus.BAD_REQUEST);
                }

//                    if (StringProcessingUtils.isBlankOrNull(symptom)) {
//                        throw new CommonException(rowIndex + 1 + "행 증상 데이터가 누락되었습니다.",
//                            HttpStatus.BAD_REQUEST);
//                    }
//
//                    if (StringProcessingUtils.isBlankOrNull(treatment)) {
//                        throw new CommonException(rowIndex + 1 + "행 처치 데이터가 누락되었습니다.",
//                            HttpStatus.BAD_REQUEST);
//                    }

                String[] gradeClassSplit = gradeClass.split("-");

                Data data = new Data();

                // 학생 생성
                // 학년/반/이름으로 조회 후 없으면 생성
                Student student = studentMapper.selectBySchoolYearGradeClassName(
                        request.getSchoolOid(), request.getSchoolSub().name(),
                        DateUtils.getFiscalYearStartDate(date).substring(0, 4),
                        gradeClass.split("-")[0].trim(), gradeClass.split("-")[1].trim(), name.trim())
                    .orElse(null);

                if (student == null) {
                    student = new Student();
                    student.setYear(date.substring(0, 4));
                    student.setGrade(gradeClassSplit[0]);
                    student.setClassName(gradeClassSplit[1]);
                    student.setName(name);
                    student.setGender(gender.equals("남") ? "M" : gender.equals("여") ? "F" : "E");
                    student.setTocareYn("N");
                    student.setSpecialYn("N");
                    student.setSchoolOid(request.getSchoolOid());
                    student.setSchoolSub(request.getSchoolSub().name());
                    student.setStdidfyNo("");
                    student.setStdNo(stdNo);
                    student.setRegistMemoid(ao.getMember().getOid());
                    student.setUpdateMemoid(ao.getMember().getOid());
                    student.setTransferedYn("N");

                    studentMapper.insertStudent(student);
                }

                data.setStudent(student);

                // 일지 기록 생성
                DiaryLog diaryLog = DiaryLog.builder().flag("S").treater(treater)
                    .lTime(hasTime && lTime != null ? lTime : null)
                    .exitTime(hasTime && exitTime != null ? exitTime : null)
                    .registMemoid(ao.getMember().getOid()).updateMemoid(ao.getMember().getOid())
                    .dbsts("A").build();

                data.setDiaryLog(diaryLog);

                // 증상 기록 생성
                if (!StringProcessingUtils.isBlankOrNull(symptom)) {
                    SymptomLog symptomLog = SymptomLog.builder().symptomOid(29).sympCatcode("N")
                        .symptom(symptom).registMemoid(ao.getMember().getOid())
                        .updateMemoid(ao.getMember().getOid()).dbsts("A").build();

                    data.setSymptomLog(symptomLog);
                }

                // 처치 기록 생성
                if (!StringProcessingUtils.isBlankOrNull(treatment)) {
                    TreatmentLog treatmentLog = TreatmentLog.builder().treatment(treatment)
                        .dbsts("A").registMemoid(ao.getMember().getOid())
                        .updateMemoid(ao.getMember().getOid()).treatCd("Z").build();

                    data.setTreatmentLog(treatmentLog);
                }

                // 학생,증상,처치 묶음 세팅
                vo.getData().add(data);

                rowIndex++;

            }
        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException(e);
        }

        int diaryOid = 0;
        // 일지 insert

        Diary foundDiary = diaryMapper.selectByDate(
                DiaryReq.builder().schoolSub(request.getSchoolSub().name())
                    .schoolOid(request.getSchoolOid()).date(vo.getDiarySaveReq().getDate()).build())
            .orElse(null);

        if (foundDiary == null) {
            DiarySaveRes diarySaveRes = diaryService.saveDiary(vo.getDiarySaveReq());
            diaryOid = diarySaveRes.getDiaryOid();
        } else {
            diaryOid = foundDiary.getOid();
        }

        for (Data data : vo.getData()) {

            // 일지 기록 insert
            data.getDiaryLog().setDiaryOid(diaryOid);
            data.getDiaryLog().setPatientOid(data.getStudent().getOid());

            diaryLogMapper.insertDiaryLog2(data.getDiaryLog());

            // 증상 insert
            if (data.getSymptomLog() != null) {
                data.getSymptomLog().setDiarylogOid(data.getDiaryLog().getOid());
                data.getSymptomLog().setHandwritingYn(YN.Y);

                symptomLogMapper.insertSymptomLog2(data.getSymptomLog());
            }

            // 처치 insert
            if (data.getTreatmentLog() != null) {
                data.getTreatmentLog().setDiarylogOid(data.getDiaryLog().getOid());
                data.getTreatmentLog().setHandwritingYn(YN.Y);

                treatmentLogMapper.insertTreatment2(data.getTreatmentLog());
            }
        }
    }

    // 보건이용기록 처방 버튼
    public DiaryLogRes copyFromHistory(DiaryLogHistoryTreatmentReq request) {

        AuthenticationObject ao = authUtils.getPrincipal();

        if (Objects.equals(request.getSourceDiaryLogOid(), request.getTargetDiaryLogOid())) {
            throw new CommonException(ExceptionCode.DIARY_LOG_SAME_HISTORY);
        }

        DiaryLogRes sourceDiaryLog = diaryLogMapper.selectByOid2(request.getSourceDiaryLogOid())
            .orElseThrow(
                () -> new CommonException("복사할 " + ExceptionCode.DIARY_LOG_NOT_FOUND.getMessage(),
                    HttpStatus.NOT_FOUND));

        Diary sourceDiary = diaryMapper.selectByOid(sourceDiaryLog.getDiaryOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(sourceDiary.getSchoolOid());

        diaryLogMapper.selectByOid2(request.getTargetDiaryLogOid()).orElseThrow(
            () -> new CommonException("적용할 대상 " + ExceptionCode.DIARY_LOG_NOT_FOUND.getMessage(),
                HttpStatus.NOT_FOUND));

        if (symptomLogMapper.selectByDiaryLogOid(request.getTargetDiaryLogOid()).isEmpty()) {
            // 현재 입력 중인 일지 기록에, 증상 기록이 없으면, 증상 기록도 복사
            List<SymptomLog> sourceSymptomLogList = symptomLogMapper.selectByDiaryLogOid(
                request.getSourceDiaryLogOid());

            for (SymptomLog sourceSl : sourceSymptomLogList) {
                sourceSl.setDiarylogOid(request.getTargetDiaryLogOid());
                sourceSl.setRegistMemoid(ao.getMember().getOid());
                sourceSl.setUpdateMemoid(ao.getMember().getOid());

                symptomLogMapper.insertSymptomLog2(sourceSl);
            }
        }

        // 처치 복사
        List<TreatmentLog> sourceTreatmentLogList = treatmentLogMapper.selectByDiaryLogOid(
            request.getSourceDiaryLogOid());

        for (TreatmentLog sourceTl : sourceTreatmentLogList) {
            sourceTl.setDiarylogOid(request.getTargetDiaryLogOid());
            sourceTl.setRegistMemoid(ao.getMember().getOid());
            sourceTl.setUpdateMemoid(ao.getMember().getOid());

            treatmentLogMapper.insertTreatment2(sourceTl);
        }

        return diaryLogMapper.selectByOid2(request.getTargetDiaryLogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));
    }
}