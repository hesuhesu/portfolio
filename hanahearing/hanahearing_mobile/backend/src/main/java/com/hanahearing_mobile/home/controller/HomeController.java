package com.hanahearing_mobile.home.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.home.dto.response.GetHomeHearingAidSummaryResponse;
import com.hanahearing_mobile.home.dto.response.GetHomeSummaryResponse;
import com.hanahearing_mobile.home.service.HomeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 홈 대시보드 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/home")
@Tag(name = "홈", description = "모바일 홈 API")
public class HomeController {

	private final HomeService homeService;

	@GetMapping("/summary")
	@Operation(summary = "홈 요약 조회 — 다음 예약·문서함 건수")
	public GetHomeSummaryResponse getHomeSummary(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return homeService.getHomeSummary(principal.getCode());
	}

	@GetMapping("/hearing-aid-summary")
	@Operation(summary = "홈 보청기 요약 — 보증 만료 예정·급여 재신청")
	public GetHomeHearingAidSummaryResponse getHearingAidSummary(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return homeService.getHearingAidSummary(principal.getCode());
	}
}
