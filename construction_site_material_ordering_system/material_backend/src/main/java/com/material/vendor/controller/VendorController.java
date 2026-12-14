package com.material.vendor.controller;

import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.vendor.dto.req.GetVendorReq;
import com.material.vendor.dto.req.SetVendorReq;
import com.material.vendor.dto.req.UpdVendorReq;
import com.material.vendor.dto.res.GetVendorCountRes;
import com.material.vendor.dto.res.GetVendorRes;
import com.material.vendor.service.VendorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/vendor")
@RequiredArgsConstructor
@Slf4j
public class VendorController {

    private final VendorService vendorService;

    @GetMapping
    @Operation(summary = "현장 별 거래처 리스트 조회(lv2 ~ lv4 사용 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<ApiResponse<GetVendorCountRes>> list(
            @AuthenticationPrincipal LoginRes user,
            GetVendorReq req) {
        log.info("현장 별 거래처 리스트 조회[list] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(vendorService.getVendorList(req));
    }

    @GetMapping("/{id}")
    @Operation(summary = "거래처 상세 조회 (lv2 ~ lv4 사용 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.userCanAccessThisVendorsAsLv2ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetVendorRes>> get(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id) {
        log.info("거래처 상세 조회[get] 호출 - user : {}, id : {}", user, id);
        return DefaultRes.build(vendorService.getVendorDetail(id));
    }

    @PostMapping
    @Operation(summary = "거래처 생성 (lv3 ~ lv4 사용 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.lv3ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetVendorRes>> create(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody SetVendorReq req) {
        log.info("거래처 생성[create] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(vendorService.createVendor(req));
    }

    @PutMapping("/{id}")
    @Operation(summary = "거래처 업데이트 (lv3 ~ lv4 사용 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.userCanAccessThisVendorAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetVendorRes>> update(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody UpdVendorReq req) {
        log.info("거래처 업데이트[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(vendorService.updateVendor(id, req));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "거래처 삭제 (lv3 ~ lv4 사용가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.userCanAccessThisVendorAsLv3ToLv4(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteStatus(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id) {
        log.info("거래처 삭제[deleteStatus] 호출 - user : {}, id : {}", user, id);
    	vendorService.deleteVendor(id);
        return DefaultRes.buildDeleteMsg();
    }
}

