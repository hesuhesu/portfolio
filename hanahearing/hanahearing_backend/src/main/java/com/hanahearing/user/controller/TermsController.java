package com.hanahearing.user.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.user.dto.TermsAgreeRequest;
import com.hanahearing.user.dto.TermsAgreementCheckRes;
import com.hanahearing.user.service.TermsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user/terms")
@RequiredArgsConstructor
@Tag(name = "약관 관리", description = "약관 동의 관련 API")
public class TermsController {

    private final TermsService termsService;

    @GetMapping("/check")
    @Operation(summary = "약관 동의 상태 확인", description = "로그인한 사용자의 약관별 동의 상태를 확인합니다. 동의한 약관은 termsId와 agreed=true만 반환하고, 미동의 또는 버전 불일치 약관은 상세 정보를 반환합니다.")
    public ResponseEntity<TermsAgreementCheckRes> checkTermsAgreement(
            @AuthenticationPrincipal User user
    ) {
        TermsAgreementCheckRes response = termsService.checkTermsAgreement(user);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/client-info")
    @Operation(summary = "클라이언트 정보 조회", description = "서명에 필요한 클라이언트 IP 주소를 반환합니다.")
    public ResponseEntity<Map<String, String>> getClientInfo(HttpServletRequest request) {
        String ip = termsService.extractClientIp(request);
        Map<String, String> info = new HashMap<>();
        info.put("ip", ip);
        return ResponseEntity.ok(info);
    }

    @PostMapping("/agree/{termsId}")
    @Operation(summary = "약관 동의 (프론트엔드 전자서명)", description = "프론트엔드에서 생성한 전자서명을 검증 후 약관 동의를 저장합니다.")
    public ResponseEntity<DefaultRes> agreeToTermsWithSignature(
            @AuthenticationPrincipal User user,
            @PathVariable Integer termsId,
            @Valid @RequestBody TermsAgreeRequest request,
            HttpServletRequest httpRequest
    ) {
        termsService.agreeToTermsWithSignature(user, termsId, request, httpRequest);
        return DefaultRes.build(null, "");
    }
}
