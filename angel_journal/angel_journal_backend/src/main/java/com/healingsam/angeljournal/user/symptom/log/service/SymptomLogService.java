package com.healingsam.angeljournal.user.symptom.log.service;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.log.run.history.mapper.DiaryLogRunHistoryMapper;
import com.healingsam.angeljournal.user.diary.log.run.history.sevice.DiaryLogRunHistoryService;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.DiaryLogRunHistory;
import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomInfoReq;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SaveSymptomLogReq;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SymptomLogModifyReq;
import com.healingsam.angeljournal.user.symptom.log.dto.res.SaveSymptomLogRes;
import com.healingsam.angeljournal.user.symptom.log.dto.res.SaveSymptomLogRes.SymptomInfo;
import com.healingsam.angeljournal.user.symptom.log.mapper.SymptomLogMapper;
import com.healingsam.angeljournal.user.symptom.mapper.SymptomMapper;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SymptomLogService {

    private final SymptomLogMapper symptomLogMapper;
    private final SymptomMapper symptomMapper;
    private final DiaryLogMapper diaryLogMapper;
    private final DiaryLogRunHistoryService diaryLogRunHistoryService;
    private final DiaryLogRunHistoryMapper diaryLogRunHistoryMapper;
    private final DiaryMapper diaryMapper;
    private final AuthUtils authUtils;

    @Transactional
    public SaveSymptomLogRes saveSymptomLog(SaveSymptomLogReq req, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(req.getSchoolOid());

        log.info("증상 기록 저장 - 일지로그 oid: {}, 학교 oid: {}", req.getDiaryLogOid(), req.getSchoolOid());

        DiaryLog diaryLog = diaryLogMapper.selectByOidAndSchoolOid(req.getDiaryLogOid(),
                req.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        // 기 저장된 증상 로그 조회
//        List<Integer> symptomOidList = symptomLogMapper.selectByDiaryLogOid(req.getDiaryLogOid())
//            .stream().map(SymptomLog::getSymptomOid).toList();
//        for (SymptomInfoReq symptomRef : req.getSymptomList()) {
//            // 이미 저장된 증상이라면
//            if (symptomOidList.contains(symptomRef.getOid())) {
//                throw new CommonException(ExceptionCode.SYMPTOM_LOG_DUPLICATE);
//            }
//        }

        List<SymptomLog> symptomLogs = new ArrayList<>();
        List<DiaryLogRunHistory> runHistoryList = new ArrayList<>();

        // 증상 정보 유효성 확인
        for (SymptomInfoReq symptom : req.getSymptomList()) {
//            List<SymptomRes> symptomInfo = symptomLogMapper.checkSymptomInfo(symptom.getCode(),
//                req.getSchoolOid(), symptom.getOid(), symptom.getName().split("\\(")[0]);
//            if (symptomInfo.isEmpty()) {
//                log.error("증상 기록 저장 실패, 해당 학교에 속하지 않은 증상 목록 - 일지로그 oid: {}, 학교 oid: {}",
//                    req.getDiaryLogOid(), req.getSchoolOid());
//                throw new CommonException(ExceptionCode.SYMPTOM_LIST_NOT_CONTAINS);
//            }

            symptomLogs.add(
                SymptomLog.builder().diarylogOid(req.getDiaryLogOid()).symptom(symptom.getName())
                    .symptomOid(symptom.getOid()).sympCatcode(symptom.getCode()).dbsts("A")
                    .registMemoid(ao.getMember().getOid())
                    .updateMemoid(ao.getMember().getOid())
                    .handwritingYn(symptom.getHandwritingYn())
                    .build());
        }

        SaveSymptomLogRes res = new SaveSymptomLogRes();
        res.setSymptomList(new ArrayList<>());

        String closedYear = symptomLogMapper.findClosedYearIfExists(req.getDiaryLogOid());
        if (closedYear != null) {
            throw new CommonException(ExceptionCode.DIARY_CLOSED);
        }

        for (SymptomLog symptom : symptomLogs) {
            int result = symptomLogMapper.insertSymptomLog2(symptom);
            if (result < 1) {
                throw new CommonException(ExceptionCode.SYMPTOM_LOG_INSERT_FAILED,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                .diaryLogOid(diaryLog.getOid()).memberOid(ao.getMember().getOid())
                .afterOid(symptom.getIdx()).type(RunHistoryType.SYMPTOM_LOG_INSERT).build();
            runHistoryList.add(runHistory);
        }

        // 실행 기록 저장
        diaryLogRunHistoryService.insertHistory(runHistoryList, diaryLog.getDiaryOid());

//        int insertedId = symptomLogMapper.insertSymptomLog(req);
//        if (insertedId < 1) {
//            throw new CommonException(ExceptionCode.SYMPTOM_LOG_INSERT_FAILED,
//                HttpStatus.INTERNAL_SERVER_ERROR);
//        }

        res.setDiaryLogOid(req.getDiaryLogOid());
        res.setSymptomList(symptomLogs.stream().map(
            e -> SymptomInfo.builder().oid(e.getIdx()).name(e.getSymptom())
                .symptomOid(e.getSymptomOid()).build()).toList());

//        for (int i = 0; i < res.getSymptomList().size(); i++) {
//            res.getSymptomList().get(i)
//                .setSymptomBaseOid(req.getSymptomList().get(i).getSymptomBaseOid());
//        }

        // 실행 기록 저장
//        DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
//            .diaryLogOid(res.getDiaryLogOid()).memberOid(res.)
//            .memberOid(req.getMemberOid())
//            .type(RunHistoryType.DIARY_LOG_INSERT)
//            .beforeOid(insertedOid)
//            .registDt(now).updateDt(now)
//            .build();
//
//        diaryLogRunHistoryService.insertHistory(List.of(runHistory));

        return res;
    }

    // 수정
    @Transactional
    public SymptomLog modifySymptomLogContent(SymptomLogModifyReq request,
        AuthenticationObject ao) {

        SymptomLog symptomLog = symptomLogMapper.selectByOid(request.getSymptomLogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_LOG_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(symptomLog.getDiarylogOid()));

        if (symptomLog.getHandwritingYn() == YN.N) {
            throw new CommonException("직접 입력한 증상 기록만 수정이 가능합니다.", HttpStatus.BAD_REQUEST);
        }

        String beforeSymptom = symptomLog.getSymptom();

        symptomLog.setSymptom(request.getSymptom());
        symptomLog.setUpdateMemoid(ao.getMember().getOid());

        symptomLogMapper.updateSymptomLogContent(symptomLog);

        // 실행 기록 저장
        DiaryLog diaryLog = diaryLogMapper.selectByOid(symptomLog.getDiarylogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        // 실행 기록
        DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
            .diaryLogOid(symptomLog.getDiarylogOid()).memberOid(ao.getMember().getOid())
            .beforeOid(symptomLog.getIdx()).afterOid(symptomLog.getIdx())
            .beforeData(beforeSymptom).afterData(request.getSymptom())
            .type(RunHistoryType.SYMPTOM_LOG_UPDATE).build();

        diaryLogRunHistoryService.insertHistory(List.of(runHistory), diaryLog.getDiaryOid());

        return symptomLogMapper.selectByOid(symptomLog.getIdx())
            .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_LOG_NOT_FOUND));
    }

    @Transactional
    public void removeSymptomLog(int schoolOid, Integer oid, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        log.info("증상 로그 삭제 - oid: {}, 학교 oid: {}", oid, schoolOid);

        SymptomLog symptomLog = symptomLogMapper.selectByOidAndSchoolOid(oid, schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_LOG_NOT_FOUND));

        DiaryLog diaryLog = diaryLogMapper.selectByOid(symptomLog.getDiarylogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        int deleteResult = symptomLogMapper.updateAsDelete(oid);

        if (deleteResult < 1) {
            throw new CommonException(ExceptionCode.SYMPTOM_LOG_DELETE_FAILED);
        }

        // 실행 기록 저장
        DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
            .diaryLogOid(diaryLog.getDiaryOid()).memberOid(ao.getMember().getOid()).beforeOid(oid)
            .afterOid(oid).type(RunHistoryType.SYMPTOM_LOG_DELETE).build();

        diaryLogRunHistoryService.insertHistory(List.of(runHistory), diaryLog.getDiaryOid());
    }
}
