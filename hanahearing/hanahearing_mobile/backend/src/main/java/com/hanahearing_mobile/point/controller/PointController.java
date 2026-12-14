package com.hanahearing_mobile.point.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.point.dto.request.CashExchangeRequest;
import com.hanahearing_mobile.point.dto.request.GetPointHistoryRequest;
import com.hanahearing_mobile.point.dto.response.CashExchangeResponse;
import com.hanahearing_mobile.point.dto.response.GetMyPointResponse;
import com.hanahearing_mobile.point.dto.response.GetPointConfigResponse;
import com.hanahearing_mobile.point.dto.response.GetPointHistoryResponse;
import com.hanahearing_mobile.point.dto.response.GetPointSummaryResponse;
import com.hanahearing_mobile.point.service.PointService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;

/** 포인트 API — /api/point 공통 엔드포인트 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/point")
@Tag(name = "포인트", description = "모바일 포인트 API")
public class PointController {

	private final PointService pointService;

	@GetMapping("/my")
	@Operation(summary = "내 포인트 조회")
	public GetMyPointResponse getMyPoint(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return pointService.getMyPoint(principal.getCode());
	}

	@GetMapping("/history")
	@Operation(summary = "포인트 이력 조회")
	public GetPointHistoryResponse getPointHistory(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@ModelAttribute GetPointHistoryRequest request) {
		return pointService.getPointHistory(principal.getCode(), request);
	}

	@GetMapping("/config")
	@Operation(summary = "포인트 적립 정책값 조회")
	public GetPointConfigResponse getPointConfig() {
		return pointService.getPointConfig();
	}

	@GetMapping("/summary")
	@Operation(summary = "포인트 허브 요약 — 누적 회차·마일스톤")
	public GetPointSummaryResponse getPointSummary(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return pointService.getPointSummary(principal.getCode());
	}

	@PostMapping("/cash-exchange")
	@Operation(summary = "포인트 현금 환전 신청")
	public CashExchangeResponse cashExchange(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@Valid @RequestBody CashExchangeRequest request) {
		return pointService.cashExchange(principal.getCode(), request);
	}
}
