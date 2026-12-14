package com.hanahearing.authentication.controller;

import com.hanahearing.authentication.dto.LoginRequest;
import com.hanahearing.authentication.dto.LoginResultRes;
import com.hanahearing.authentication.dto.ReissueRequest;
import com.hanahearing.authentication.service.AuthenticationService;
import com.hanahearing.common.DefaultRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth/")
@Tag(name = "인증", description = "")
public class LoginController {

    private final AuthenticationService authService;

    @Value("${app.auth.use-cookie-refresh-token:false}")
    private boolean useCookieRefreshToken;

    @PostMapping("/login")
    @Operation(summary = "로그인")
    public ResponseEntity<LoginResultRes> login(@RequestBody @Valid LoginRequest req) {
        LoginResultRes res = authService.login(req);
        return DefaultRes.buildWithCookie(res, res.getRefreshToken(), useCookieRefreshToken);
    }

    @PostMapping("/reissue")
    @Operation(summary = "토큰 재발급")
    public ResponseEntity<LoginResultRes> reissue(HttpServletRequest request, @RequestBody(required = false) ReissueRequest body) {
        LoginResultRes res = authService.reissue(request, body);
        return DefaultRes.buildWithCookie(res, res.getRefreshToken(), useCookieRefreshToken);
    }

    @PostMapping("/test-token")
    @Operation(summary = "테스트 토큰 발급", description = "테스트할 때 편하려고 쓰는 엑세스 한달짜리 토큰" +
            "testAlias에 testuserHQ 입력하면 본부 계정, testuserEMPLOYEE입력하면 가맹점주 계정, testuserSTORE 입력하면 가맹점계정")
    public ResponseEntity<LoginResultRes> testToken(@RequestParam String testAlias) {
        LoginResultRes res = authService.testToken(testAlias);
        return DefaultRes.buildWithCookie(res, res.getRefreshToken(), useCookieRefreshToken);
    }

    @GetMapping("/client-info")
    @Operation(summary = "클라이언트 정보 조회 (비인증)", description = "회원가입 시 서명에 필요한 클라이언트 IP 주소를 반환합니다.")
    public ResponseEntity<?> getClientInfo(HttpServletRequest request) {
        String ip = authService.extractClientIp(request);
        Map<String, String> info = new java.util.HashMap<>();
        info.put("ip", ip);
        return ResponseEntity.ok(info);
    }
}
