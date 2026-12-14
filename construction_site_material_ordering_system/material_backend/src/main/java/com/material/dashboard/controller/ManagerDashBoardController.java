package com.material.dashboard.controller;

import com.material.common.DefaultRes;
import com.material.dashboard.dto.res.*;
import com.material.dashboard.service.ManagerDashBoardService;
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
@RequestMapping("/api/manager/dashboard")
@RequiredArgsConstructor
@Slf4j
public class ManagerDashBoardController {
    private final ManagerDashBoardService managerDashBoardService;

    @GetMapping("/material/request/overview/{siteId}")
    @Operation(summary = "자재 요청 현황 조회 - CEO, 관리자 용 (lv2 ~ lv4)", description = "자재 요청 현황 조회 - CEO, 관리자 용")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<MaterialRequestOverviewRes>> getMaterialRequestOverview(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("자재 요청 현황 조회[getMaterialRequestOverview] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getMaterialRequestOverview(user, siteId));
    }

    @GetMapping("/member/{siteId}")
    @Operation(summary = "멤버 현황 조회 - CEO, 관리자 용 (lv2 ~ lv4)", description = "멤버 현황 조회 - CEO, 관리자 용")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<MemberOverviewRes>> getMemberOverview(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("멤버 현황 조회[getMemberOverview] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getMemberOverview(user, siteId));
    }

    @GetMapping("/overlap/{siteId}")
    @Operation(summary = "중복 요청 현황 - CEO, 관리자 용 (lv2 ~ lv4)", description = "중복 요청 현황")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<OverlapRequestRes>> getOverlapRequestOverview(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("중복 요청 현황[getOverlapRequestOverview] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getOverlapRequestOverview(user, siteId));
    }

    @GetMapping("/material/data/total/price/{siteId}")
    @Operation(summary = "자재 금액 합계 - CEO, 관리자 용 (lv2 ~ lv4)", description = "자재 금액 합계")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<TotalMaterialDataPriceRes>> getTotalMaterialDataPrice(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("자재 금액 합계[getTotalMaterialDataPrice] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getTotalMaterialDataPrice(user, siteId));
    }

    @GetMapping("/material/over/payment/{siteId}")
    @Operation(summary = "과지급 품목, 금액 현황 - CEO, 관리자 용 (lv2 ~ lv4)", description = "과지급 품목, 금액 현황")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<OverPaymentOverviewRes>>> getOverPaymentCount(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("과지급 품목, 금액 현황[getOverPaymentCount] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getOverPaymentOverview(user, siteId));
    }

    @GetMapping("/total/request/{siteId}")
    @Operation(summary = "어제 누적 요청 현황 - CEO, 관리자 용 (lv2 ~ lv4)", description = "어제 누적 요청 현황")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<TotalRequestRes>> getTotalRequest(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("어제 누적 요청 현황[getTotalRequest] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getTotalRequest(user, siteId));
    }

    @GetMapping("/total/payment/{siteId}")
    @Operation(summary = "지급 완료 금액 현황 - CEO, 관리자 용 (lv2 ~ lv4)", description = "지급 완료 금액 현황")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<TotalPaymentAmountRes>> getTotalPayment(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("지급 완료 금액 현황[getTotalPayment] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getTotalPayment(user, siteId));
    }

    @GetMapping("/material/{year}/{siteId}")
    @Operation(summary = "년도별 발주 금액, 발주 건수 월 그래프 조회 - CEO, 관리자 용 (lv2 ~ lv4)", description = "년도별 발주 금액, 발주 건수 월 그래프 조회")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<YearlyMaterialOverviewRes>>> getYearlyMaterialStats(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable int year,
            @PathVariable Long siteId
    ) {
        log.info("년도별 발주 금액, 발주 건수 월 그래프 조회[getYearlyMaterialStats] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getYearlyMaterialStats(user, year, siteId));
    }

    @GetMapping("/material/over/payment/category/{siteId}")
    @Operation(summary = "과지급 카테고리 그래프 조회 - CEO, 관리자 용 (lv2 ~ lv4)", description = "과지급 카테고리 그래프 조회")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<List<OverPaymentPerCategoryRes>>> getOverPaymentPerCategory(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long siteId
    ) {
        log.info("과지급 카테고리 그래프 조회[getOverPaymentPerCategory] 요청 - 시간 : {}, user : {}, siteId : {}", LocalDateTime.now(), user, siteId);
        return DefaultRes.build(managerDashBoardService.getOverPaymentPerCategory(user, siteId));
    }

}
