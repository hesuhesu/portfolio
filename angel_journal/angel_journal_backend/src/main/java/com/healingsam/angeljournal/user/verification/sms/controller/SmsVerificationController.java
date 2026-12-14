package com.healingsam.angeljournal.user.verification.sms.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.verification.sms.dto.req.SmsVerificationCodeReq;
import com.healingsam.angeljournal.user.verification.sms.dto.req.SmsVerificationReq;
import com.healingsam.angeljournal.user.verification.sms.service.SmsVerificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * SMS 인증 API 컨트롤러
 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms-verification")
@Tag(name = "SMS 인증 API", description = "icodekorea SMS 인증 서비스")
public class SmsVerificationController {

    private final SmsVerificationService smsVerificationService;

    @Operation(
        summary = "SMS 인증번호 요청",
        description = "휴대폰 번호로 6자리 인증번호를 발송합니다. (유효시간: 5분)"
    )
    @PostMapping("/code")
    public ResponseEntity<ApiResponse<Void>> requestSmsVerificationCode(
        @RequestBody @Valid SmsVerificationCodeReq request) {

        // 전화번호 공백 제거
        request.setPhoneNumber(request.getPhoneNumber().trim());

        smsVerificationService.saveSmsVerificationCode(request);

        return DefaultRes.buildSuccess();
    }

    @Operation(
        summary = "SMS 인증번호 확인",
        description = "발송된 6자리 인증번호를 검증합니다."
    )
    @PostMapping
    public ResponseEntity<ApiResponse<Void>> requestSmsVerification(
        @RequestBody @Valid SmsVerificationReq request) {

        // 전화번호 공백 제거
        request.setPhoneNumber(request.getPhoneNumber().trim());

        smsVerificationService.verifyCode(request);

        return DefaultRes.buildSuccess();
    }
}
