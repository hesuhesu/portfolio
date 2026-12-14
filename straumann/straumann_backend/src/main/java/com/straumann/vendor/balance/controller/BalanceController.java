package com.straumann.vendor.balance.controller;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.balance.dto.req.DeleteBalancePerKeyReq;
import com.straumann.vendor.balance.dto.req.DeleteBalanceReq;
import com.straumann.vendor.balance.dto.req.GetBalanceReq;
import com.straumann.vendor.balance.dto.res.DeleteBalanceRes;
import com.straumann.vendor.balance.dto.res.GetBalanceRes;
import com.straumann.vendor.balance.service.BalanceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/vendor/balance")
@RequiredArgsConstructor
@Tag(name = "거래 잔액 확인 API")
@Slf4j
public class BalanceController {
    private final BalanceService balanceService;

    @Operation(summary = "거래 잔액 파일 업로드", description = "거래 잔액 엑셀 파일을 업로드 한다.")
    @PreAuthorize("hasRole('1')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> uploadBalanceFile(
            @AuthenticationPrincipal LoginRes user,
            @RequestPart("file") MultipartFile file
    ) {
        try{
            return DefaultRes.build(balanceService.readAndUpdate(file, user));
        } catch (Exception e) {
            log.error("거래 잔액 파일 업로드 업로드 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }

    }

    @Operation(summary = "거래처별 거래잔액 내역 조회", description = "거래처별로 거래잔액 내역을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<GetBalanceRes>>> getBalance(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetBalanceReq req
    ) {
        return DefaultRes.build(balanceService.getBalance(user, req));
    }

    @Operation(summary = "거래처별 거래잔액 내역 삭제", description = "거래잔액을 삭제한다.")
    @PreAuthorize("hasRole('1')")
    @DeleteMapping
    public ResponseEntity<DefaultRes.ApiResponse<DeleteBalanceRes>> deleteBalance(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteBalanceReq req
    ) {
        log.info("deleteBalance 요청 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(balanceService.deleteBalance(user, req));
    }

    @Operation(summary = "identify Key값 기준 거래잔약 내역 삭제", description = "identifyKey별 거래잔액을 삭제한다.")
    @PreAuthorize("hasRole('1')")
    @DeleteMapping("/identify-key")
    public ResponseEntity<DefaultRes.ApiResponse<DeleteBalanceRes>> deleteBalancePerIdentifyKey(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteBalancePerKeyReq req
    ) {
        log.info("deleteBalancePerIdentifyKey 요청 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(balanceService.deleteBalancePerIdentifyKey(user, req));
    }
}
