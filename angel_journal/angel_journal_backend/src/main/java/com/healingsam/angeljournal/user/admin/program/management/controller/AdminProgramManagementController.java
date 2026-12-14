package com.healingsam.angeljournal.user.admin.program.management.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.admin.program.management.dto.req.ProgramSettingModifyReq;
import com.healingsam.angeljournal.user.admin.program.management.dto.req.ProgramSettingReq;
import com.healingsam.angeljournal.user.admin.program.management.dto.res.ProgramSettingRes;
import com.healingsam.angeljournal.user.admin.program.management.service.AdminProgramManagementService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/program-management")
public class AdminProgramManagementController {

    private final AdminProgramManagementService adminProgramManagementService;

    @Operation(description = "개인 별 프로그램 관리 정보 조회 (없으면 자동 생성)")
    @GetMapping
    public ResponseEntity<ApiResponse<ProgramSettingRes>> programSettingDetail() {

        ProgramSettingRes response = adminProgramManagementService.findProgramSetting();

        return DefaultRes.build(response);
    }

    @Operation(description = "프로그램 관리 정보 수정")
    @PatchMapping
    public ResponseEntity<ApiResponse<ProgramSettingRes>> programSettingModify(
        @RequestBody ProgramSettingModifyReq request) {

        ProgramSettingRes response = adminProgramManagementService.modifyProgramSetting(
            request);

        return DefaultRes.build(response);
    }
}
