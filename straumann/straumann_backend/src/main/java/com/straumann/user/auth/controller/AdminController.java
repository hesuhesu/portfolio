package com.straumann.user.auth.controller;

import com.straumann.common.DefaultRes;
import com.straumann.user.auth.dto.req.AdminChangePasswordReq;
import com.straumann.user.auth.dto.req.AdminVerifyReq;
import com.straumann.user.auth.service.AdminService;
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
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Admin 계정 관리 API")
public class AdminController {
    private final AdminService adminService;

    @Operation(summary = "admin 계정 검증", description = "id가 admin인지, 비밀번호가 일치하는지 확인한다.")
    @PostMapping("/verify")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> verify(
            @Valid @RequestBody AdminVerifyReq req
    ) {
        return DefaultRes.build(adminService.verify(req));
    }

    @Operation(summary = "admin 계정 비밀번호 변경", description = "uid=admin 계정의 비밀번호를 변경한다.")
    @PostMapping("/password")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> changePassword(
            @Valid @RequestBody AdminChangePasswordReq req
    ) {
        return DefaultRes.build(adminService.changePassword(req));
    }
}
