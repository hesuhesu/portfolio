package com.straumann.user.auth.controller;

import com.straumann.common.DefaultRes;
import com.straumann.user.auth.dto.req.ChangePasswordReq;
import com.straumann.user.auth.dto.req.RefreshPasswordReq;
import com.straumann.user.auth.dto.req.RegisterPasswordReq;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.service.PasswordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/manage/password")
@RequiredArgsConstructor
@Tag(name = "비밀번호 관리")
public class PasswordController {
    private final PasswordService passwordService;

    @Operation(summary = "비밀번호 변경", description = "비밀번호를 새로 발급한다.")
    @PatchMapping
    public ResponseEntity<DefaultRes.ApiResponse<Void>> changePassword(
            @AuthenticationPrincipal LoginRes user,
            @Valid @RequestBody ChangePasswordReq req
    ) {
        return DefaultRes.build(passwordService.changePassword(user, req));
    }

    @Operation(summary = "비밀번호 등록[영업 스태프 용]", description = "비밀번호를 등록한다. (영업팀원·팀장·영업관리)")
    @PreAuthorize("hasRole('2') or hasRole('4') or hasRole('5')")
    @PostMapping("/sales/user")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> registerPassword(
            @AuthenticationPrincipal LoginRes user,
            @Valid @RequestBody RegisterPasswordReq req
    ) {
        return DefaultRes.build(passwordService.registerPassword(user, req));
    }

    @Operation(summary = "비밀번호 재설정 - 인증절차 안 거침", description = "비밀번호 재설정")
    @PostMapping("/refresh")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> refreshPassword(
            @Valid @RequestBody RefreshPasswordReq req
    ) {
        return DefaultRes.build(passwordService.refreshPassword(req));
    }
}
