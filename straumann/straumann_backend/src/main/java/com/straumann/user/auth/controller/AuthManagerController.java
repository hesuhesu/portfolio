package com.straumann.user.auth.controller;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.user.auth.dto.req.*;
import com.straumann.user.auth.dto.res.*;
import com.straumann.user.auth.service.AuthManagerService;
import com.straumann.user.auth.service.SalesTeamService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/manage/auth")
@RequiredArgsConstructor
@Tag(name = "계정 관리")
public class AuthManagerController {

    private final AuthManagerService authManagerService;
    private final SalesTeamService salesTeamService;

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "고객 계정 등록", description = "고객 계정을 등록한다.")
    @PostMapping("/vendor")
    public ResponseEntity<DefaultRes.ApiResponse<VendorRes>> createVendor(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody CreateVendorReq req
    ) {
        return DefaultRes.build(authManagerService.createVendor(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "직원 계정 등록", description = "직원(영업팀원) 계정을 등록한다.")
    @PostMapping("/sales")
    public ResponseEntity<DefaultRes.ApiResponse<SalesRes>> createSales(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody CreateSalesReq req
    ) {
        return DefaultRes.build(authManagerService.createSales(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "고객 계정 조회", description = "고객 계정을 조회한다.")
    @GetMapping("/vendor")
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<VendorRes>>> getVendorList(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute SearchAccountReq req
    ) {
        return DefaultRes.build(authManagerService.getVendorList(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "고객 계정 삭제", description = "고객 계정을 삭제한다.")
    @DeleteMapping("/vendor")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteVendorList(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody List<SelectVendorReq> req
    ) {
        return DefaultRes.build(authManagerService.deleteVendorList(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "고객 계정 수정", description = "고객 계정을 수정한다.")
    @PatchMapping("/vendor")
    public ResponseEntity<DefaultRes.ApiResponse<VendorRes>> patchVendor(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody PatchVendorReq req
    ) {
        return DefaultRes.build(authManagerService.patchVendor(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "직원 계정 조회", description = "직원(영업팀원·팀장·영업관리) 계정을 조회한다.")
    @GetMapping("/sales")
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<SalesRes>>> getSalesList(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute SearchAccountReq req
    ) {
        return DefaultRes.build(authManagerService.getSalesList(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "직원 계정 삭제", description = "직원 계정들을 삭제한다.")
    @DeleteMapping("/sales")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteSalesList(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody List<SelectSalesReq> req
    ) {
        return DefaultRes.build(authManagerService.deleteSalesList(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "직원 계정 수정", description = "직원 계정을 수정한다.")
    @PatchMapping("/sales")
    public ResponseEntity<DefaultRes.ApiResponse<SalesRes>> patchSales(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody PatchSalesReq req
    ) {
        return DefaultRes.build(authManagerService.patchSales(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "직원 비밀번호 초기화", description = "직원의 비밀번호를 초기화 한다.")
    @PostMapping("/sales/password/reset")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> initialSalesPassword(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody List<SelectSalesReq> req
    ) {
        return DefaultRes.build(authManagerService.initialSalesPassword(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "담당 거래처 목록 조회", description = "직원의 담당 거래처를 조회한다.")
    @GetMapping("/sales/vendors")
    public ResponseEntity<DefaultRes.ApiResponse<List<VendorRes>>> getSalesVendors(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute SelectSalesReq req
    ) {
        return DefaultRes.build(authManagerService.getSalesVendors(user, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "마스터 파일 업로드", description = "마스터 파일을 업로드 한다[거래처 비번은 임시로 1234로 고정한다.]")
    @PostMapping(value = "/master", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DefaultRes.ApiResponse<MasterExcelRowRes>> uploadMasterFile(
            @AuthenticationPrincipal LoginRes user,
            @RequestPart("file") MultipartFile file
    ) {
        return DefaultRes.build(authManagerService.uploadMasterFile(user, file));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "사용자 접속 목록 조회", description = "사용자 접속 목록을 조회한다.")
    @GetMapping("/today/session/list")
    public ResponseEntity<DefaultRes.ApiResponse<List<TodaySessionRes>>> getTodaySessionList(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(authManagerService.getTodaySessionList(user));
    }

    @PreAuthorize("hasRole('1') or hasRole('5')")
    @Operation(summary = "영업팀 목록 조회", description = "영업팀 목록을 조회한다.")
    @GetMapping("/teams")
    public ResponseEntity<DefaultRes.ApiResponse<List<SalesTeamRes>>> getTeams(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(salesTeamService.getTeams());
    }

    @PreAuthorize("hasRole('1') or hasRole('4') or hasRole('5')")
    @Operation(summary = "영업팀 상세 조회", description = "영업팀 상세(팀원 목록)를 조회한다. 팀장은 본인 팀만, 영업관리는 전체 조회 가능.")
    @GetMapping("/teams/{teamCode}")
    public ResponseEntity<DefaultRes.ApiResponse<SalesTeamRes>> getTeam(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String teamCode
    ) {
        return DefaultRes.build(salesTeamService.getTeam(user, teamCode));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업팀장 지정", description = "영업팀장을 지정한다. 통합관리자만 가능.")
    @PatchMapping("/teams/{teamCode}/leader")
    public ResponseEntity<DefaultRes.ApiResponse<SalesTeamRes>> setTeamLeader(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String teamCode,
            @RequestBody SetTeamLeaderReq req
    ) {
        return DefaultRes.build(salesTeamService.setTeamLeader(user, teamCode, req));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업팀장 지정 해제", description = "영업팀장을 해제하여 공석으로 둔다. 통합관리자만 가능.")
    @DeleteMapping("/teams/{teamCode}/leader")
    public ResponseEntity<DefaultRes.ApiResponse<SalesTeamRes>> clearTeamLeader(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String teamCode
    ) {
        return DefaultRes.build(salesTeamService.clearTeamLeader(user, teamCode));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업팀원 추가", description = "영업팀에 팀원을 추가한다. 팀장은 팀원으로 추가할 수 없다. 통합관리자만 가능.")
    @PostMapping("/teams/{teamCode}/members/{memberSgrp}")
    public ResponseEntity<DefaultRes.ApiResponse<SalesTeamRes>> addTeamMember(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String teamCode,
            @PathVariable String memberSgrp
    ) {
        return DefaultRes.build(salesTeamService.addTeamMember(user, teamCode, memberSgrp));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업팀원 제거", description = "영업팀에서 팀원을 제거한다. 통합관리자만 가능.")
    @DeleteMapping("/teams/{teamCode}/members/{memberSgrp}")
    public ResponseEntity<DefaultRes.ApiResponse<SalesTeamRes>> removeTeamMember(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String teamCode,
            @PathVariable String memberSgrp
    ) {
        return DefaultRes.build(salesTeamService.removeTeamMember(user, teamCode, memberSgrp));
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업관리(CE) 계정 목록", description = "영업관리 권한 계정 목록을 조회한다.")
    @GetMapping("/sales/ce")
    public ResponseEntity<DefaultRes.ApiResponse<List<String>>> getCeAccounts(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(salesTeamService.getCeAccounts());
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업관리(CE) 지정", description = "영업팀원·영업팀장을 영업관리(CE)로 지정한다. 통합관리자만 가능. 팀장/팀원 배정은 해제된다.")
    @PatchMapping("/sales/{sgrp}/ce")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> assignCe(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String sgrp
    ) {
        salesTeamService.assignCe(user, sgrp);
        return DefaultRes.build(null);
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "영업관리(CE) 해제", description = "영업관리(CE) 권한을 해제한다. 통합관리자만 가능.")
    @DeleteMapping("/sales/{sgrp}/ce")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> revokeCe(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable String sgrp
    ) {
        salesTeamService.revokeCe(user, sgrp);
        return DefaultRes.build(null);
    }

    @PreAuthorize("hasRole('1')")
    @Operation(summary = "월별 접속 목록 조회", description = "월별로 접속 목록을 조회한다.")
    @GetMapping("/monthly/session")
    public ResponseEntity<DefaultRes.ApiResponse<List<MonthlySessionRes>>> getMonthlySession(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(authManagerService.getMonthlySession(user));
    }
}
