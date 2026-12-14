package com.healingsam.angeljournal.user.medical.survey.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.medical.survey.dto.req.MedicalSurveySaveReq;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingListReq;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingStateReq;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingStreamDetachReq;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyDetailRes;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyWaitingListRes;
import com.healingsam.angeljournal.user.medical.survey.service.MedicalSurveyService;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.medical.survey.sse.MedicalWaitingSseBroadcaster;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/medical-survey")
@Tag(name = "문진표 API")
public class MedicalSurveyController {

    private final MedicalSurveyService medicalSurveyService;
    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;
    private final AuthUtils authUtils;

    @Operation(summary = "문진표 조회", description = "문진표 내용을 조회합니다.")
    @GetMapping("/{medicalSurveyOid}")
    public ResponseEntity<ApiResponse<MedicalSurveyDetailRes>> medicalSurveyDetails(
        @PathVariable Integer medicalSurveyOid) {

        MedicalSurveyDetailRes response = medicalSurveyService.findMedicalSurvey(
            medicalSurveyOid);

        return DefaultRes.build(response);
    }


    @Operation(summary = "문진표 저장", description = "문진표를 작성하고 저장합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<Void>> medicalSurveyAdd(
        @RequestBody @Valid MedicalSurveySaveReq request) {

        medicalSurveyService.saveMedicalSurvey(request);

        return DefaultRes.buildSuccess();
    }


    @Operation(summary = "진료 대기자 목록", description = "메인페이지 진료 현재 대기자 목록을 조회합니다.")
    @GetMapping("/waiting")
    public ResponseEntity<ApiResponse<List<MedicalSurveyWaitingListRes>>> waitingList(
        @ParameterObject @Valid WaitingListReq request) {

        List<MedicalSurveyWaitingListRes> response = medicalSurveyService.findWaitingList(request);

        return DefaultRes.build(response);
    }

    @Operation(
        summary = "진료 대기자 목록 SSE",
        description = "대기 목록에 변화가 있을 때 알림을 받습니다. 알림 수신 후 진료 대기자 목록 조회 API로 다시 불러오세요. "
            + "로그인 토큰과 schoolOid 헤더가 필요합니다."
    )
    @GetMapping(value = "/waiting/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter waitingStream(HttpServletRequest request) {
        String schoolOidHeader = request.getHeader("schoolOid");
        if (schoolOidHeader == null || schoolOidHeader.isBlank()) {
            throw new CommonException(ExceptionCode.ADMIN_MEDICAL_SURVEY_SCHOOL_OID_MISS);
        }
        int schoolOid;
        try {
            schoolOid = Integer.parseInt(schoolOidHeader.trim());
        } catch (NumberFormatException e) {
            throw new CommonException(ExceptionCode.INVALID_VALUE);
        }
        AuthenticationObject auth = authUtils.getPrincipalNullable();
        if (auth == null || auth.getMember() == null) {
            throw new CommonException(ExceptionCode.INVALID_AUTHENTICATION);
        }
        return medicalWaitingSseBroadcaster.subscribe(schoolOid, auth.getMember().getOid());
    }

    @Operation(
        summary = "진료 대기자 SSE 구독 해제",
        description = "connected 이벤트의 subscriptionId 로 서버 구독을 즉시 해제합니다. "
            + "페이지 이탈·탭 종료 시 프록시 지연 없이 연결을 정리할 때 사용합니다."
    )
    @PostMapping("/waiting/stream/detach")
    public ResponseEntity<ApiResponse<Void>> waitingStreamDetach(
        @RequestBody @Valid WaitingStreamDetachReq request) {
        medicalWaitingSseBroadcaster.detach(request.getSubscriptionId());
        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "진료 대기 상태 수정", description = "진료 대기 상태 값을 업데이트 합니다.")
    @PutMapping("/{oid}/waiting-state")
    public ResponseEntity<ApiResponse<Void>> waitingStateUpdate(
        @PathVariable Integer oid,
        @RequestBody @Valid WaitingStateReq request) {

        medicalSurveyService.modifyWaitingState(oid, request.getState());

        return DefaultRes.buildUpdateMsg();
    }
}
