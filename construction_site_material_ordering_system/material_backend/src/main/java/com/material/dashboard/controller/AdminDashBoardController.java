package com.material.dashboard.controller;

import com.material.common.DefaultRes;
import com.material.dashboard.dto.res.*;
import com.material.dashboard.service.AdminDashBoardService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
@Slf4j
public class AdminDashBoardController {
    private final AdminDashBoardService adminDashBoardService;
    @GetMapping("/usage")
    @Operation(summary = "이용 현황 통계 (이용중인 건설사, 회원 수, 개설 현장 수, 신규피드백, 승인 대기 중인 건설사) - 시스템 관리자만 이용가능", description = "이용 현황 통계 (이용중인 건설사, 회원 수, 개설 현장 수, 신규피드백, 승인 대기 중인 건설사) - 시스템 관리자만 이용가능")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<UsageStatsRes>> getUsageStats(
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("이용 현황 통계[getUsageStats] 호출 - 시간 : {}, user : {}", LocalDateTime.now(), user);
        return DefaultRes.build(adminDashBoardService.getUsageStats());
    }

    @GetMapping("/member/{year}")
    @Operation(summary = "년도별 회원 현황 월 그래프 조회 - 시스템 관리자만 이용가능", description = "년도별 회원 현황 월 그래프 조회")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<List<YearlyMemberCountRes>>> getYearlyMemberCount(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable int year
    ) {
        log.info("년도별 회원 현황 월 그래프 조회[getYearlyMemberCount] 호출 - 시간 : {}, user : {}, year : {}", LocalDateTime.now(), user, year);
        return DefaultRes.build(adminDashBoardService.getYearlyMemberCount(year));
    }

    @GetMapping("/total/request")
    @Operation(summary = "어제 누적 요청 현황 - 시스템 관리자만 이용가능", description = "어제 누적 요청 현황")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<TotalRequestRes>> getTotalRequest(
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("어제 누적 요청 현황[getTotalRequest] 호출 - 시간 : {}, user : {}", LocalDateTime.now(), user);
        return DefaultRes.build(adminDashBoardService.getTotalRequest());
    }

    @GetMapping("/total/payment")
    @Operation(summary = "지급 완료 금액 현황 - 시스템 관리자만 이용가능", description = "지급 완료 금액 현황")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<TotalPaymentAmountRes>> getTotalPayment(
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("지급 완료 금액 현황[getTotalPayment] 호출 - 시간 : {}, user : {}", LocalDateTime.now(), user);
        return DefaultRes.build(adminDashBoardService.getTotalPayment());
    }

    @GetMapping("/material/{year}")
    @Operation(summary = "년도별 발주 금액, 발주 건수 월 그래프 조회 - 시스템 관리자만 이용가능", description = "년도별 발주 금액, 발주 건수 월 그래프 조회")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<List<YearlyMaterialOverviewRes>>> getYearlyMaterialStats(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable int year
    ) {
        log.info("년도별 발주 금액, 발주 건수 월 그래프 조회[getYearlyMaterialStats] 호출 - 시간 : {}, user : {}, year : {}", LocalDateTime.now(), user, year);
        return DefaultRes.build(adminDashBoardService.getYearlyMaterialStats(year));
    }
}
