package com.hanahearing_mobile.myhearing.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.myhearing.dto.response.AudiogramResponse;
import com.hanahearing_mobile.myhearing.dto.response.DynamicStatResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingClaimResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingDevicesResponse;
import com.hanahearing_mobile.myhearing.dto.response.GetMyHearingWarrantyDetailResponse;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse;
import com.hanahearing_mobile.myhearing.service.MyHearingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.time.YearMonth;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** 내 청력·보청기 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/myhearing")
@Tag(name = "내 청력·보청기", description = "청력 여정 API")
public class MyHearingController {

	private final MyHearingService myHearingService;

	@GetMapping("/audiogram/default")
	@Operation(summary = "최신 오디오그램 1건 — PC GET /api/customer/{id}/audiogram/default")
	public AudiogramResponse getDefaultAudiogram(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return myHearingService.getDefaultAudiogram(principal.getCode());
	}

	@GetMapping("/speech-understanding")
	@Operation(summary = "청취기록 기반 말소리 이해 능력 — 최근 30일 착용 Y1/Q4 집계")
	public SpeechUnderstandingResponse getSpeechUnderstanding(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return myHearingService.getSpeechUnderstanding(principal.getCode());
	}

	@GetMapping("/monthly-report")
	@Operation(summary = "청취기록 월간 리포트 — yearMonth 기준 EMA 집계")
	public MonthlyReportResponse getMonthlyReport(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth yearMonth) {
		return myHearingService.getMonthlyReport(principal.getCode(), yearMonth);
	}

	@GetMapping("/stat-configs/data")
	@Operation(summary = "월간 통계 — mo_config_ema_stat 기반 동적 집계")
	public DynamicStatResponse getDynamicStatData(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth yearMonth) {
		return myHearingService.getDynamicStatData(principal.getCode(), yearMonth);
	}

	@GetMapping("/devices")
	@Operation(summary = "보유 보청기 카드·급여 현황 요약")
	public GetMyHearingDevicesResponse getDevices(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return myHearingService.getDevices(principal.getCode());
	}

	@GetMapping("/warranty/{customerHearingAidId}")
	@Operation(summary = "보증 관리 상세 — 보청기 1건 + 수리 / AS 이력")
	public GetMyHearingWarrantyDetailResponse getWarrantyDetail(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@PathVariable Long customerHearingAidId) {
		return myHearingService.getWarrantyDetail(principal.getCode(), customerHearingAidId);
	}

	@GetMapping("/claim")
	@Operation(summary = "급여 현황 — 요약·타임라인·서류 체크리스트")
	public GetMyHearingClaimResponse getClaim(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@RequestParam(required = false) Long saleId) {
		return myHearingService.getClaim(principal.getCode(), saleId);
	}
}
