package com.hanahearing_mobile.auth.controller;

import com.hanahearing_mobile.auth.dto.request.FcmTokenSaveRequest;
import com.hanahearing_mobile.auth.dto.request.MobileAccountSummaryRequest;
import com.hanahearing_mobile.auth.dto.request.TermsAgreeRequest;
import com.hanahearing_mobile.auth.dto.response.MobileAccountSummaryResponse;
import com.hanahearing_mobile.auth.service.AuthenticationService;
import com.hanahearing_mobile.common.CommonResponse;
import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 기기 accountList JWT로 센터·고객 목록 조회 */
@RestController
@Profile("!test")
@RequiredArgsConstructor
@RequestMapping("/api/account")
@Tag(name = "모바일 계정", description = "기기 accountList JWT 기반 센터 조회")
public class AccountController {

	private final AuthenticationService authenticationService;

	@PostMapping("/summaries")
	@Operation(summary = "기기 계정 목록 조회", description = "accountList JWT를 파싱해 센터·고객·온보딩 상태 조회")
	public ResponseEntity<CommonResponse<List<MobileAccountSummaryResponse>>> getAccountSummaries(
			@RequestBody @Valid MobileAccountSummaryRequest request) {
		return CommonResponse.success(authenticationService.getAccountSummaries(request));
	}

	@PostMapping("/terms-agree")
	@Operation(summary = "약관 동의", description = "terms_agreed_at 기록 + 동의한 terms_id 별 이력(mo_terms_agreement) 저장")
	public ResponseEntity<CommonResponse<Void>> agreeTerms(
			@RequestBody(required = false) TermsAgreeRequest request,
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		List<Integer> termsIds = request == null ? null : request.getTermsIds();
		authenticationService.agreeTerms(principal.getCode(), termsIds);
		return CommonResponse.success(null);
	}

	@PostMapping("/onboarding/tutorial-ema")
	@Operation(summary = "청취 연습 완료", description = "mo_app_code.tutorial_ema_completed_at 기록")
	public ResponseEntity<CommonResponse<Void>> completeTutorialEma(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		authenticationService.completeTutorialEma(principal.getCode());
		return CommonResponse.success(null);
	}

	@PostMapping("/onboarding/tutorial-guide")
	@Operation(summary = "착용 가이드 완료", description = "mo_app_code.tutorial_guide_completed_at 기록")
	public ResponseEntity<CommonResponse<Void>> completeTutorialGuide(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		authenticationService.completeTutorialGuide(principal.getCode());
		return CommonResponse.success(null);
	}

	@PostMapping("/fcm-token")
	@Operation(summary = "FCM 토큰 저장", description = "활성 앱코드 목록에 FCM 등록 토큰 저장")
	public ResponseEntity<CommonResponse<Void>> saveFcmToken(
			@RequestBody @Valid FcmTokenSaveRequest request) {
		authenticationService.saveFcmToken(request);
		return CommonResponse.buildSaveMsg();
	}
}
