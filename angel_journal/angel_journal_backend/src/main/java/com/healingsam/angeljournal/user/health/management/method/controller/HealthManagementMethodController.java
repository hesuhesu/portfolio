package com.healingsam.angeljournal.user.health.management.method.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.health.management.method.dto.req.HealthManagementMethodModifyReq;
import com.healingsam.angeljournal.user.health.management.method.dto.req.HealthManagementMethodSaveReq;
import com.healingsam.angeljournal.user.health.management.method.dto.res.HealthManagementMethodRes;
import com.healingsam.angeljournal.user.health.management.method.service.HealthManagementMethodService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/health-management-method")
public class HealthManagementMethodController {

    private final HealthManagementMethodService healthManagementMethodService;

    @Operation(summary = "oid로 건강관리쪽지 조회(상세)")
    @GetMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthManagementMethodRes>> healthManagementMethodDetailsByOid(
        @PathVariable Integer oid) {

        HealthManagementMethodRes response = healthManagementMethodService.findByOid(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "diaryLogOid로 건강관리쪽지 조회(상세)")
    @GetMapping
    public ResponseEntity<ApiResponse<HealthManagementMethodRes>> healthManagementMethodDetailsByDiaryLogOid(
        @RequestParam Integer diaryLogOid) {

        HealthManagementMethodRes response = healthManagementMethodService.findByDiaryLogOid(diaryLogOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건강관리쪽지 생성")
    @PostMapping
    public ResponseEntity<ApiResponse<HealthManagementMethodRes>> healthROomPassAdd
        (@RequestBody @Valid HealthManagementMethodSaveReq request) {

        HealthManagementMethodRes response = healthManagementMethodService.saveHealthManagementMethod(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건강관리쪽지 내용 수정")
    @PutMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthManagementMethodRes>> healthROomPassModify(
        @PathVariable Integer oid,
        @RequestBody @Valid HealthManagementMethodModifyReq request) {

        HealthManagementMethodRes response = healthManagementMethodService.modifyHealthManagementMethod(
            oid, request);

        return DefaultRes.build(response);
    }
}
