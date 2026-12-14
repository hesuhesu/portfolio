package com.healingsam.angeljournal.user.admin.health.management.method.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodModifyReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodRemoveReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodSaveReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.res.HealthMethodRes;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.res.HealthMethodSaveRes;
import com.healingsam.angeljournal.user.admin.health.management.method.mapper.AdminHealthManagementMethodMapper;
import com.healingsam.angeljournal.user.admin.health.management.method.service.AdminHealthManagementMethodService;
import com.healingsam.angeljournal.user.domain.AdminHealthManagementMethod;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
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
@RequestMapping("/api/health-method")
@Tag(name = "건강관리 쪽지 관리 API")
public class AdminHealthManagementMethodController {

    private final AdminHealthManagementMethodService adminHealthManagementMethodService;

    @Operation(summary = "건강관리 쪽지 단일 조회", description = "겅강관리 쪽지 정보를 단일 조회합니다.")
    @GetMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthMethodRes>> healthMethodDetails(
        @PathVariable Integer oid) {

        HealthMethodRes response = adminHealthManagementMethodService.findByOid(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교별 건강관리 쪽지 목록 조회", description = "학교별 겅강관리 쪽지 정보 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<HealthMethodRes>>> healthMethodList(
        @Parameter(description = "학교 oid") @RequestParam Integer schoolOid) {

        List<HealthMethodRes> response = adminHealthManagementMethodService.findAllHealthMethod(
            schoolOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교별 건강관리 쪽지 생성", description = "학교별 겅강관리 쪽지 정보를 생성합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<HealthMethodSaveRes>> healthMethodSave(
        @RequestBody @Valid HealthMethodSaveReq request) {

        HealthMethodSaveRes response = adminHealthManagementMethodService.saveHealthMethod(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교별 건강관리 쪽지 수정", description = "학교별 겅강관리 쪽지 정보 내용을 수정합니다.")
    @PutMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthMethodRes>> healthMethodModify(
        @PathVariable Integer oid,
        @RequestBody @Valid HealthMethodModifyReq request) {

        request.setOid(oid);

        HealthMethodRes response = adminHealthManagementMethodService.modifyHealthMethod(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교별 건강관리 쪽지 삭제", description = "학교별 겅강관리 쪽지 정보를 단일 삭제합니다.")
    @DeleteMapping("/{oid}")
    public ResponseEntity<ApiResponse<Void>> healthMethodRemove(
        @PathVariable Integer oid, @ParameterObject @Valid HealthMethodRemoveReq request) {

        request.setOid(oid);

        adminHealthManagementMethodService.removeHealthMethod(request);

        return DefaultRes.buildDeleteMsg();
    }

}