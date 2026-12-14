package com.straumann.dashboard.controller;

import com.straumann.banner.dto.res.GetBannerRes;
import com.straumann.common.DefaultRes;
import com.straumann.dashboard.dto.res.*;
import com.straumann.dashboard.service.DashBoardService;
import com.straumann.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "대시보드 API")
@Slf4j
public class DashBoardController {
    private final DashBoardService dashBoardService;

    @Operation(summary = "연도별 입금금액", description = "연도별 입금금액 조회")
    @GetMapping("/payment")
    public ResponseEntity<DefaultRes.ApiResponse<GetPaymentDashBoardRes>> getPaymentDashBoard(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getPaymentDashBoard(user));
    }

    @Operation(summary = "연도별 주문금액", description = "연도별 주문금액 조회")
    @GetMapping("/order")
    public ResponseEntity<DefaultRes.ApiResponse<GetOrderAmountDashBoardRes>> getOrderAmountDashBoard(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getOrderAmountDashBoard(user));
    }

    @Operation(summary = "현재 잔액", description = "현재 잔액 조회")
    @GetMapping("/balance")
    public ResponseEntity<DefaultRes.ApiResponse<GetBalanceDashBoard>> getBalanceDashBoard(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getBalanceDashBoard(user));
    }

    @Operation(summary = "최근 1년 이내 자주구매한 제품 Top10", description = "구매수량이 높은 제품10개를 반환")
    @GetMapping("/purchase")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetManyOrderMaterial>>> getManyPurchaseMaterial(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getManyPurchaseMaterial(user));
    }

    @Operation(summary = "제품별 월매출", description = "제품별 월 매출 반환")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @GetMapping("/month/material")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMonthMaterialRes>>> getMonthMaterialOrder(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getMonthMaterialOrder(user));
    }

    @Operation(summary = "거래처 매출 순위", description = "년도별로 거래처 매출 순위")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @GetMapping("/vendor/sales")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetVendorSalesRes>>> getVendorSales(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getVendorSales(user));
    }

    @Operation(summary = "최근 거래 내역", description = "최근 거래 내역을 조회한다.")
    @GetMapping("/transaction")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetTransactionRes>>> getTransaction(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getTransaction(user));
    }

    @Operation(summary = "계약 목록 조회", description = "계약 목록을 조회한다.")
    @GetMapping("/contract")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetContractRes>>> getContract(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getContract(user));
    }

    @Operation(summary = "배너 조회[대시보드용]", description = "현재 사용중인 배너를 조회한다.")
    @GetMapping("/banner")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetBannerRes>>> getBanner(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(dashBoardService.getBanner(user));
    }
}
