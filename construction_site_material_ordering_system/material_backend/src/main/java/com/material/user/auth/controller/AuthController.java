package com.material.user.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.common.DefaultRes;
import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.user.auth.dto.req.SignInWithKakaoReq;
import com.material.user.auth.dto.req.SignUpWithKakaoReq;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.dto.service.AuthService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
@Tag(name = "인증(Auth) API")
public class AuthController {

    private final AuthService authService;
    
    @Operation(summary = "소셜 로그인", description = "소셜로그인 요청")
    @PostMapping("/signInWithKakao")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> signInWithKakao(HttpServletRequest servletRequest, @RequestBody @Valid SignInWithKakaoReq request) {

    	LoginRes response = authService.signInWithKakao(request, servletRequest);

        return DefaultRes.build(response);
    }
    
    @Operation(summary = "회원가입", description = "카카오 회원가입")
    @PostMapping("/signUpWithKakao")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> signUp(
            HttpServletRequest request, @RequestBody @Valid SignUpWithKakaoReq signUpReq) {

        String bearerToken = request.getHeader("Authorization");

        if (bearerToken == null || !bearerToken.startsWith("Bearer ")) {
            throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN);
        }

        // "Bearer " 제거 → 실제 카카오 access_token
        String accessToken = bearerToken.substring(7);

        LoginRes response = authService.signUpWithKakao(accessToken, signUpReq);

        return DefaultRes.build(response);
    }

    @Operation(summary = "체험하기용 토큰 발급", description = "체험하기용 토큰을 발급해준다.")
    @PostMapping("/signInForTest")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> signInForTest(HttpServletRequest servletRequest) {
        LoginRes response = authService.signInForTest(servletRequest);
        return DefaultRes.build(response);
    }

    
}
