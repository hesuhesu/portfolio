package com.hanahearing_mobile.auth.controller;

import com.hanahearing_mobile.auth.dto.request.MobileLoginRequest;
import com.hanahearing_mobile.auth.dto.request.MobileReissueRequest;
import com.hanahearing_mobile.auth.dto.response.MobileLoginResponse;
import com.hanahearing_mobile.auth.service.AuthenticationService;
import com.hanahearing_mobile.common.CommonResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Profile("!test")
@RequiredArgsConstructor
@RequestMapping("/api/auth")
@Tag(name = "모바일 인증", description = "OTP 로그인")
public class AuthController {

	private final AuthenticationService authenticationService;

	@PostMapping("/login")
	@Operation(summary = "모바일 로그인", description = "OTP로 JWT 발급")
	public ResponseEntity<CommonResponse<MobileLoginResponse>> login(
			@RequestBody @Valid MobileLoginRequest request) {
		return CommonResponse.success(authenticationService.login(request));
	}

	@PostMapping("/reissue")
	@Operation(summary = "토큰 재발급")
	public ResponseEntity<CommonResponse<MobileLoginResponse>> reissue(
			@RequestBody(required = false) MobileReissueRequest request) {
		return CommonResponse.success(authenticationService.reissue(request));
	}
}
