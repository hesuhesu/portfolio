package com.straumann.user.auth.controller;

import com.straumann.common.DefaultRes;
import com.straumann.user.auth.dto.req.*;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "인증/인가 API")
public class AuthController {
    private final PasswordEncoder passwordEncoder;
    private final AuthService authService;
//    @Operation(summary = "비밀번호 생성기(개발 후 반드시 지울 것)", description = "비밀번호를 해싱해서 준다.(비밀번호는 12345678)")
//    @PostMapping("/test/password")
//    public ResponseEntity<DefaultRes.ApiResponse<String>> createPassword() {
//        return DefaultRes.build(passwordEncoder.encode("12345678"));
//    }

    @Operation(summary = "로그인 api", description = "로그인 api")
    @PostMapping("/login")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> login(
            @RequestBody LoginReq req
    ) {
        LoginRes response = authService.login(req);
        return DefaultRes.build(response);
    }

    @Operation(summary = "이메일 인증번호 전송 api", description = "이메일을 치면 인증번호를 전송한다.")
    @PostMapping("/email")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> authEmail(
            @AuthenticationPrincipal LoginRes loginRes,
            @RequestBody AuthEmailReq req
    ) {
        authService.sendEmailCode(loginRes, req);
        return DefaultRes.build();
    }

    @Operation(summary = "이메일 인증번호 전송 api [비밀번호 재설정용] - 인증절차 안 거침", description = "비밀번호 찾기 메뉴에서의 인증번호 전송")
    @PostMapping("/email/no-auth")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> authEmailNoAuth(
            @RequestBody NoAuthEmailReq req
    ) {
        authService.sendNoAuthEmailCode(req);
        return DefaultRes.build();
    }

    @Operation(summary = "인증번호 확인", description = "인증번호가 맞는지 확인한다.")
    @GetMapping("/code")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> isCorrectCode(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute IsCorrectCodeReq req
    ) {
        return DefaultRes.build(authService.isCorrectCode(user, req));
    }

    @Operation(summary = "인증번호 확인 - 인증,인가 안 거침", description = "인증번호가 맞는지 확인하는데 인증인가는 필요없는 api이다.")
    @GetMapping("/code/no-auth")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> isCorrectCodeNoAuth(
            @ModelAttribute IsCorrectCodeNoAuthReq req
    ) {
        return DefaultRes.build(authService.isCorrectCodeNoAuth(req));
    }

}
