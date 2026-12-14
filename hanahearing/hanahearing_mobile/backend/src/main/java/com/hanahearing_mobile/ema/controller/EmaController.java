package com.hanahearing_mobile.ema.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.ema.dto.request.CommentRefineRequest;
import com.hanahearing_mobile.ema.dto.request.SubmitSurveyRequest;
import com.hanahearing_mobile.ema.dto.response.EmaCommentSttResponse;
import com.hanahearing_mobile.ema.dto.response.EmaCalendarResponse;
import com.hanahearing_mobile.ema.dto.response.EmaDailyResponse;
import com.hanahearing_mobile.ema.dto.response.EmaRoundDetailResponse;
import com.hanahearing_mobile.ema.dto.response.EmaSummaryResponse;
import com.hanahearing_mobile.ema.dto.response.StartSurveyResponse;
import com.hanahearing_mobile.ema.dto.response.SubmitSurveyResponse;
import com.hanahearing_mobile.ema.dto.response.SurveyQuestionsResponse;
import com.hanahearing_mobile.ema.service.EmaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.time.YearMonth;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/** EMA 청취기록 API — /api/ema */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/ema")
@Tag(name = "EMA 청취기록", description = "모바일 EMA 청취기록 API")
public class EmaController {

    private final EmaService emaService;

    @PostMapping("/survey/start")
    @Operation(summary = "EMA 기록 시작", description = "dailySequence=0 이면 연습(테스트) 회차로 시작합니다. 미지정 시 불시 검사(1~4차) 규칙을 따릅니다.")
    public StartSurveyResponse startSurvey(
            @AuthenticationPrincipal MobileAppPrincipal principal,
            @RequestParam(required = false) Integer dailySequence) {
        return emaService.startSurvey(principal.getCode(), dailySequence);
    }

    @GetMapping("/survey/questions")
    @Operation(summary = "EMA 기록 질문 전체 조회", description = "질문·선택지·분기 규칙을 반환합니다. 클라이언트에서 오프라인 분기 처리에 사용합니다.")
    public SurveyQuestionsResponse getSurveyQuestions() {
        return emaService.getSurveyQuestions();
    }

    @PostMapping(value = "/survey/submit", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "EMA 기록 응답 제출", description = "질문별 응답과 음성 녹음 파일(2개)을 저장하고 회차를 완료 처리합니다.")
    public SubmitSurveyResponse submitSurvey(
            @AuthenticationPrincipal MobileAppPrincipal principal,
            @RequestPart("survey") @Valid SubmitSurveyRequest request,
            @RequestPart(name = "emaRecord", required = false) MultipartFile emaRecord,
            @RequestPart(name = "emaCommentRecord", required = false) MultipartFile emaCommentRecord) {
        return emaService.submitSurvey(principal.getCode(), request, emaRecord, emaCommentRecord);
    }

    @PostMapping(value = "/survey/record", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "EMA 객관식 음성 첨부", description = "이미 완료된 회차에 설문 구간(객관식) 주변소음 녹음 파일만 추가 저장합니다. 앱이 응답 저장 완료 후 직접 호출합니다.")
    public void uploadRoundRecord(
            @AuthenticationPrincipal MobileAppPrincipal principal,
            @RequestParam Integer dailySequence,
            @RequestPart("emaRecord") MultipartFile emaRecord) {
        emaService.saveRoundRecord(principal.getCode(), dailySequence, emaRecord);
    }

    @PostMapping(value = "/survey/comment/stt", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "EMA 자유기술 음성 STT", description = "녹음 파일을 텍스트로 변환합니다.")
    public EmaCommentSttResponse transcribeComment(
            @RequestPart("audio") MultipartFile audio) {
        return emaService.transcribeComment(audio);
    }

    @PostMapping("/survey/comment/refine")
    @Operation(summary = "EMA 자유기술 STT Haiku 보정", description = "실시간 STT 초안을 모바일 백엔드에서 Claude Haiku로 직접 교정합니다.")
    public EmaCommentSttResponse refineCommentTranscript(
            @RequestBody @Valid CommentRefineRequest request) {
        return emaService.refineCommentTranscript(request.getTranscript());
    }

    @GetMapping("/survey/summary")
    @Operation(summary = "EMA 기록 요약 조회", description = "특정 차수의 기록 요약(질문·응답)을 반환합니다.")
    public EmaSummaryResponse getSurveySummary(
            @AuthenticationPrincipal MobileAppPrincipal principal,
            @RequestParam Integer dailySequence,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate emaDate) {
        return emaService.getSummary(principal.getCode(), emaDate, dailySequence);
    }

    @GetMapping("/calendar")
    @Operation(summary = "EMA 캘린더 조회", description = "지정된 연월의 캘린더(일별 기록 상태)를 조회합니다.")
    public EmaCalendarResponse getCalendarMonthly(
        @AuthenticationPrincipal MobileAppPrincipal principal,
        @RequestParam @DateTimeFormat(pattern = "yyyy-MM") YearMonth yearMonth) {
        return emaService.getCalendarMonthly(principal.getCode(), yearMonth);
    }

    @GetMapping("/calendar/daily")
    @Operation(summary = "EMA 일별 기록 현황", description = "지정된 날짜의 차수별 수신/시작/완료 시간과 기록 상태를 반환합니다.")
    public EmaDailyResponse getCalendarDaily(
        @AuthenticationPrincipal MobileAppPrincipal principal,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate emaDate) {
        return emaService.getCalendarDaily(principal.getCode(), emaDate);
    }

    @GetMapping("/calendar/daily/round")
    @Operation(summary = "EMA 차수별 상세 기록 조회", description = "특정 차수의 기록 요약(질문·응답)과 수신/시작/완료 시간을 반환합니다.")
    public EmaRoundDetailResponse getCalendarRoundDetail(
        @AuthenticationPrincipal MobileAppPrincipal principal,
        @RequestParam Long emaRoundId) {
        return emaService.getCalendarRoundDetail(principal.getCode(), emaRoundId);
    }
}
