package com.hanahearing_mobile.mycare.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.mycare.dto.response.GetCareJourneyResponse;
import com.hanahearing_mobile.mycare.service.CareJourneyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 마이케어 — 12단계 케어 여정 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/mycare")
@Tag(name = "마이케어", description = "케어 여정 API")
public class CareJourneyController {

	private final CareJourneyService careJourneyService;

	@GetMapping("/journey")
	@Operation(summary = "케어 여정 조회 — PC service-journey GET과 동일 데이터(읽기 전용)")
	public GetCareJourneyResponse getCareJourney(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return careJourneyService.getCareJourney(principal.getCode());
	}
}
