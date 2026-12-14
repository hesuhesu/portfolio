package com.ctl.auth.controller;

import com.ctl.auth.dto.req.LoginReq;
import com.ctl.auth.dto.req.PasswordResetConfirmReq;
import com.ctl.auth.dto.req.PasswordResetSendCodeReq;
import com.ctl.auth.dto.req.PasswordResetVerifyCodeReq;
import com.ctl.auth.dto.res.AccessTokenRes;
import com.ctl.auth.dto.res.LoginRes;
import com.ctl.auth.service.AuthService;
import com.ctl.auth.service.PasswordResetService;
import com.ctl.auth.support.AuthRefreshCookieSupport;
import com.ctl.common.dto.DefaultRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static com.ctl.auth.support.AuthRefreshCookieSupport.COOKIE_NAME;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "인증/인가 API")
public class AuthController {
    private final AuthService authService;
    private final PasswordResetService passwordResetService;

    @Operation(summary = "로그인 API", description = "로그인 API — refreshToken은 httpOnly 쿠키(ctl_refreshToken)로 발급")
    @PostMapping("/login")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> login(
            @Valid @RequestBody LoginReq req,
            HttpServletRequest request
    ) {
        LoginRes response = authService.login(req);
        ResponseEntity<DefaultRes.ApiResponse<LoginRes>> body = DefaultRes.build(response);
        return AuthRefreshCookieSupport.attachRefreshCookie(
                body,
                response.getRefreshToken(),
                authService.getRefreshTokenMaxAgeSeconds(),
                request
        );
    }

    @Operation(summary = "액세스 토큰 재발급", description = "httpOnly refreshToken 쿠키로 accessToken 재발급")
    @PostMapping("/token/refresh")
    public ResponseEntity<DefaultRes.ApiResponse<AccessTokenRes>> refreshToken(
            @CookieValue(value = COOKIE_NAME, required = false) String refreshTokenCookie,
            HttpServletRequest request
    ) {
        return AuthRefreshCookieSupport.buildTokenRefreshResponse(
                authService.refreshToken(refreshTokenCookie),
                authService.getRefreshTokenMaxAgeSeconds(),
                request
        );
    }

    @Operation(summary = "로그아웃", description = "refreshToken 쿠키 삭제")
    @PostMapping("/logout")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> logout(HttpServletRequest request) {
        return AuthRefreshCookieSupport.clearRefreshCookieResponse(request);
    }

    @Operation(summary = "비밀번호 재설정 — 인증번호 발송")
    @PostMapping("/password-reset/send-code")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> sendPasswordResetCode(
            @Valid @RequestBody PasswordResetSendCodeReq req
    ) {
        passwordResetService.sendVerificationCode(req);
        return DefaultRes.build();
    }

    @Operation(summary = "비밀번호 재설정 — 인증번호 확인")
    @PostMapping("/password-reset/verify-code")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> verifyPasswordResetCode(
            @Valid @RequestBody PasswordResetVerifyCodeReq req
    ) {
        passwordResetService.verifyVerificationCode(req);
        return DefaultRes.build();
    }

    @Operation(summary = "비밀번호 재설정 — 새 비밀번호 저장")
    @PostMapping("/password-reset/confirm")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> confirmPasswordReset(
            @Valid @RequestBody PasswordResetConfirmReq req
    ) {
        passwordResetService.confirmPasswordReset(req);
        return DefaultRes.buildUpdateMsg();
    }
}
