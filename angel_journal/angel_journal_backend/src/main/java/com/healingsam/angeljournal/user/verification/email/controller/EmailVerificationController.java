package com.healingsam.angeljournal.user.verification.email.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.user.verification.email.req.EmailVerificationCodeReq;
import com.healingsam.angeljournal.user.verification.email.req.EmailVerificationReq;
import com.healingsam.angeljournal.user.verification.email.service.EmailVerificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/email-verification")
@Tag(name = "이메일 인증 API")
public class EmailVerificationController {

    private final EmailVerificationService emailVerificationService;

    @Operation(summary = "이메일 인증 코드 요청", description = "이메일 인증을 위한 코드를 요청합니다.")
    @PostMapping("/code")
    public ResponseEntity<?> requestEmailVerificationCode(
        @RequestBody @Valid EmailVerificationCodeReq request) throws Exception {

        request.setEmail(request.getEmail().trim());

        emailVerificationService.saveEmailVerificationCode(request);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "이메일 인증코드 확인", description = "이메일 인증코드 확인을 요청합니다.")
    @PostMapping
    public ResponseEntity<?> requestEmailVerification(
        @RequestBody @Valid EmailVerificationReq request) {

        emailVerificationService.verifyCode(request);

        return DefaultRes.buildSuccess();
    }
}
