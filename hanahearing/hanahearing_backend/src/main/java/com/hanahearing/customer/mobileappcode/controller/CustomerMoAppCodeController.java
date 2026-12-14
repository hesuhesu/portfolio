package com.hanahearing.customer.mobileappcode.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.mobileappcode.dto.response.IssueMoAppCodeResponse;
import com.hanahearing.customer.mobileappcode.dto.response.IssueMoAppOtpResponse;
import com.hanahearing.customer.mobileappcode.service.CustomerMoAppCodeService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 고객 모바일 앱코드·OTP 발급 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "고객 모바일 앱코드", description = "모바일 앱 접속 코드·OTP 발급")
public class CustomerMoAppCodeController {

	private final CustomerMoAppCodeService customerMoAppCodeService;

	@PostMapping("/{customerId}/mo-app-code")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	@Operation(summary = "모바일 앱코드 발급", description = "고객당 1건. 이미 있으면 기존 코드 반환")
	public ResponseEntity<IssueMoAppCodeResponse> issueAppCode(
			@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerMoAppCodeService.issueAppCode(customerId));
	}

	@PostMapping("/{customerId}/mo-app-code/otp")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	@Operation(summary = "모바일 OTP 발급", description = "앱코드 선행 필요. 직원 화면에 표시 후 구두 전달")
	public ResponseEntity<IssueMoAppOtpResponse> issueOtp(
			@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerMoAppCodeService.issueOtp(customerId, user));
	}
}
