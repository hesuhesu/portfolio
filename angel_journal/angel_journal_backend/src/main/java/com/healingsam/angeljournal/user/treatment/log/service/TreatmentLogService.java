package com.healingsam.angeljournal.user.treatment.log.service;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.log.run.history.sevice.DiaryLogRunHistoryService;
import com.healingsam.angeljournal.user.domain.Commcode;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.DiaryLogRunHistory;
import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.treatment.log.dto.req.DiaryClosingInfo;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentDetailReq;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentInfoReq;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentLogModifyReq;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentReq;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentRes;
import com.healingsam.angeljournal.user.treatment.log.mapper.TreatmentLogMapper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class TreatmentLogService {

    private final TreatmentLogMapper treatmentLogMapper;
    private final DiaryLogMapper diaryLogMapper;
    private final CommcodeMapper commcodeMapper;

    private final List<String> BASE_TREATMENT_CODE = Arrays.asList("F", "G", "A", "B", "E", "C",
        "D", "J", "N", "Z");
    private final DiaryLogRunHistoryService diaryLogRunHistoryService;
    private final AuthUtils authUtils;

    @Transactional
    public TreatmentRes saveTreatment(TreatmentReq request, AuthenticationObject ao) {

        DiaryLog diaryLog = diaryLogMapper.selectByOid(request.getDiaryLogOid())
            .orElseThrow((() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND)));

        authUtils.isSchoolMemberBySchoolOid(diaryLogMapper.selectSchoolOidByOid(diaryLog.getOid()));

        // 마감 여부 확인
        DiaryClosingInfo closing = treatmentLogMapper.selectDiaryClosing(request.getDiaryLogOid());
        if (closing != null && "Y".equalsIgnoreCase(closing.getIsClosed())) {
            throw new CommonException(ExceptionCode.DIARY_LOG_CLOSED);
        }

        // 요청 정보 체크
//        for (TreatmentInfoReq info : request.getTreatmentInfoList()) {
//            if (((info.getMedicineOid() == null || info.getMedicineOid().isEmpty()) && (
//                info.getTreatmentCode() == null || info.getTreatmentCode().isEmpty())) || (
//                (info.getMedicineOid() != null && !info.getMedicineOid().isEmpty()) && (
//                    info.getTreatmentCode() != null && !info.getTreatmentCode().isEmpty()))) {
//
//                log.error("처치 저장 실패, 의약품 코드, 처치코드 정보가 동시에 있거나 모두 없음 - diaryLogOid: {}",
//                    request.getDiaryLogOid());
//                throw new CommonException(ExceptionCode.TREATMENT_LOG_REQUEST_ERROR);
//            }
//
//            // 기본 처치 데이터의 경우
//            if (BASE_TREATMENT_CODE.contains(info.getTreatmentCode())) {
//                // 의약품 정보가 있으면
//                if (info.getMedicineOid() != null && !info.getMedicineOid().isEmpty()) {
//                    log.error("처치 저장 실패. 기본 처치 데이터이지만, 의약품 요청 데이터 존재 - diaryLogOid: {}",
//                        request.getDiaryLogOid());
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_REQUEST_ERROR);
//                }
//            } else { // 의약품 처치 데이터의 경우
//                // 기본 처치 데이터 정보가 있으면
//                if (info.getTreatmentCode() != null && !info.getTreatmentCode().isEmpty()) {
//                    log.error("처치 저장 실패. 의약품 처치 데이터이지만, 기본 처치 요청 데이터 존재 - diaryLogOid: {}",
//                        request.getDiaryLogOid());
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_REQUEST_ERROR);
//                }
//            }
//        }

        List<DiaryLogRunHistory> runHistoryList = new ArrayList<>();

        // 처치 저장
        int result = 0;
        for (TreatmentInfoReq infoReq : request.getTreatmentInfoList()) {
            setTreatmentDetailJson(infoReq);
            setTreatmentDetail(infoReq);

            infoReq.setDiaryLogOid(request.getDiaryLogOid());
            infoReq.setRegistMemoid(ao.getMember().getOid());
            infoReq.setUpdateMemoid(ao.getMember().getOid());

            result += treatmentLogMapper.insertTreatment(infoReq);

            DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
                .diaryLogOid(diaryLog.getOid()).memberOid(ao.getMember().getOid())
                .afterOid(infoReq.getTreatmentLogOid()).type(RunHistoryType.TREATMENT_LOG_INSERT)
                .build();

            runHistoryList.add(runHistory);
        }

        if (result != request.getTreatmentInfoList().size()) {
            throw new CommonException(ExceptionCode.TREATMENT_LOG_INSERT_FAILED);
        }

        // 실행 기록 저장
        diaryLogRunHistoryService.insertHistory(runHistoryList, diaryLog.getDiaryOid());

        return request.toRes();
    }

    public TreatmentLog modifyTreatmentLogContent(TreatmentLogModifyReq request,
        AuthenticationObject ao) {

        TreatmentLog treatmentLog = treatmentLogMapper.selectByOid(request.getTreatmentLogOid())
            .orElseThrow((() -> new CommonException(ExceptionCode.TREATMENT_LOG_NOT_FOUND)));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(treatmentLog.getDiarylogOid()));

        if (treatmentLog.getHandwritingYn() == YN.N) {
            throw new CommonException("직접 입력한 증상 기록만 수정이 가능합니다.", HttpStatus.BAD_REQUEST);
        }

        String beforeTreatment = treatmentLog.getTreatment();

        treatmentLog.setTreatment(request.getTreatment());
        treatmentLog.setUpdateMemoid(ao.getMember().getOid());

        treatmentLogMapper.updateTreatmentLogContent(treatmentLog);

        // 실행 기록 저장
        DiaryLog diaryLog = diaryLogMapper.selectByOid(treatmentLog.getDiarylogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        // 실행 기록
        DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
            .diaryLogOid(treatmentLog.getDiarylogOid()).memberOid(ao.getMember().getOid())
            .beforeOid(treatmentLog.getIdx()).afterOid(treatmentLog.getIdx())
            .beforeData(beforeTreatment).afterData(treatmentLog.getTreatment())
            .type(RunHistoryType.TREATMENT_LOG_UPDATE).build();

        diaryLogRunHistoryService.insertHistory(List.of(runHistory), diaryLog.getDiaryOid());

        return treatmentLogMapper.selectByOid(request.getTreatmentLogOid())
            .orElseThrow((() -> new CommonException(ExceptionCode.TREATMENT_LOG_NOT_FOUND)));
    }

    // 처치 상세 내용 세팅
    private void setTreatmentDetailJson(TreatmentInfoReq request) {

        // 처치 공통코드 정보 조회
        Commcode commcode = commcodeMapper.selectByCategoryAndCode("TR", request.getTreatmentCode())
            .orElse(null);

        // 없으면 세팅 불필요
        if (commcode == null) {
            return;
        }

        Map<String, String> data = new HashMap<>();

        if (request.getTreatmentDetail() == null) {
            throw new CommonException(ExceptionCode.TREATMENT_LOG_DETAIL_MISS);
        }

        TreatmentDetailReq detail = request.getTreatmentDetail();

        switch (commcode.getIdx()) {
            case 36: // 보건지도

//                if (detail.getHealthGuide() == null || detail.getHealthGuide().isEmpty()) {
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_HEALTH_GUILD_MISS);
//                }
                if (detail.getHealthGuide() == null || detail.getHealthGuide().isEmpty()) {
                    data.put("healthGuide", detail.getHealthGuide());
                }

                break;
            case 37: // 침상안정

//                if (detail.getBedRestStartTime() == null || detail.getBedRestStartTime().isEmpty()
//                    || detail.getBedRestEndTime() == null || detail.getBedRestEndTime().isEmpty()) {
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_BED_REST_TIME_MISS);
//                }

                if (detail.getBedRestStartTime() == null || detail.getBedRestStartTime()
                    .isEmpty()) {
                    data.put("bedRestStartTime", detail.getBedRestStartTime());
                    data.put("bedRestEndTime", detail.getBedRestEndTime());
                }
                break;

            case 42: // V/S 측정

//                if ((detail.getTemperature() == null || detail.getTemperature().isEmpty()) &&
//                    (detail.getBpShrink() == null || detail.getBpShrink().isEmpty()) &&
//                    (detail.getBpRelax() == null || detail.getBpRelax().isEmpty()) &&
//                    (detail.getPressure() == null || detail.getPressure().isEmpty()) &&
//                    (detail.getBreath() == null || detail.getBreath().isEmpty())) {
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_VS_INFO_MISS);
//                }

                // T 체온
                if (detail.getTTemperature() != null && !detail.getTTemperature().isEmpty()) {
                    data.put("tTemperature", detail.getTTemperature());
                }

                // BP 혈압 수축
                if (detail.getBpShrink() != null && !detail.getBpShrink().isEmpty()) {
                    data.put("bpShrink", detail.getBpShrink());
                }

                // BP 혈압 이완
                if (detail.getBpRelax() != null && !detail.getBpRelax().isEmpty()) {
                    data.put("bpRelax", detail.getBpRelax());
                }

                // P 맥박
                if (detail.getPPressure() != null && !detail.getPPressure().isEmpty()) {
                    data.put("pPressure", detail.getPPressure());
                }

                // R 호흡
                if (detail.getBreath() != null && !detail.getBreath().isEmpty()) {
                    data.put("breath", detail.getBreath());
                }
                break;

            case 49: // 통증척도

//                if (detail.getPainScale() == null) {
//                    throw new CommonException(ExceptionCode.TREATMENT_LOG_PAIN_SCALE_MISS);
//                }

                if (detail.getPainScale() != null) {
                    data.put("painScale", detail.getPainScale().toString());
                }
                break;
        }

        if (!data.isEmpty()) {
            request.setTreatmentDetailJson(MapperUtils.toJSON(data));
        }
    }

    // 처치 상세 내용을 treatment 컬럼에 괄호로 이어 붙이기
    private void setTreatmentDetail(TreatmentInfoReq request) {

        // 처치 공통코드 정보 조회
        Commcode commcode = commcodeMapper.selectByCategoryAndCode("TR", request.getTreatmentCode())
            .orElse(null);

        // 없으면 세팅 불필요
        if (commcode == null) {
            return;
        }

        if (request.getTreatmentDetail() == null) {
            throw new CommonException(ExceptionCode.TREATMENT_LOG_DETAIL_MISS);
        }

        TreatmentDetailReq detail = request.getTreatmentDetail();

        String treatment = request.getTreatment();

        StringBuilder detailList = new StringBuilder();

        switch (commcode.getIdx()) {
            case 36: // 보건지도
                if (detail.getHealthGuide() != null && !detail.getHealthGuide().isEmpty()) {
                    detailList.append(detail.getHealthGuide());
                }
                break;

            case 49: // 통증척도
                if (detail.getPainScale() != null) {
                    detailList.append(detail.getPainScale());
                }
                break;

            case 37: // 침상안정
                if (detail.getBedRestStartTime() != null && !detail.getBedRestStartTime().isEmpty()
                    && detail.getBedRestEndTime() != null && !detail.getBedRestEndTime()
                    .isEmpty()) {
                    detailList.append(detail.getBedRestStartTime()).append(" - ")
                        .append(detail.getBedRestEndTime());
                }
                break;

            case 42: // V/S 측정

                // T 체온
                if (detail.getTTemperature() != null && !detail.getTTemperature().isEmpty()) {
                    detailList.append("T").append(detail.getTTemperature()).append(", ");
                }

                // BP 혈압 수축/이완
                if (detail.getBpShrink() != null && !detail.getBpShrink().isEmpty()
                    && detail.getBpRelax() != null && !detail.getBpRelax().isEmpty()) {
                    detailList.append("B").append(detail.getBpShrink()).append("/")
                        .append(detail.getBpRelax()).append(", ");
                }

                // P 맥박
                if (detail.getPPressure() != null && !detail.getPPressure().isEmpty()) {
                    detailList.append("P").append(detail.getPPressure()).append(", ");
                }

                // R 호흡
                if (detail.getBreath() != null && !detail.getBreath().isEmpty()) {
                    detailList.append("R").append(detail.getBreath()).append(", ");
                }

                break;
        }

        if (!detailList.isEmpty()) {
            String str = detailList.toString();

            if (str.endsWith(", ")) {
                str = str.substring(0, str.length() - 2);
            }

            treatment += "(" + str + ")";
        }

        request.setTreatment(treatment);
    }

    @Transactional
    public void removeTreatmentLog(int schoolOid, Integer oid, AuthenticationObject aO) {

        log.info("처치 로그 삭제 - oid: {}, 학교 oid: {}", oid, schoolOid);

        TreatmentLog treatmentLog = treatmentLogMapper.selectByOidAndSchoolOid(oid, schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.TREATMENT_LOG_NOT_FOUND));

        DiaryLog diaryLog = diaryLogMapper.selectByOid(treatmentLog.getDiarylogOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(diaryLogMapper.selectSchoolOidByOid(diaryLog.getOid()));

        int deleteResult = treatmentLogMapper.updateAsDelete(oid);

        if (deleteResult < 1) {
            throw new CommonException(ExceptionCode.TREATMENT_LOG_DELETE_FAILED);
        }

        // 실행 기록 저장
        DiaryLogRunHistory runHistory = DiaryLogRunHistory.builder()
            .memberOid(aO.getMember().getOid()).diaryLogOid(diaryLog.getOid())
            .type(RunHistoryType.TREATMENT_LOG_DELETE).beforeOid(oid).afterOid(oid).build();

        diaryLogRunHistoryService.insertHistory(List.of(runHistory), diaryLog.getDiaryOid());
    }
}
