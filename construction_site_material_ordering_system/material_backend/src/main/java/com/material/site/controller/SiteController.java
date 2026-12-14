package com.material.site.controller;

import com.material.site.dto.req.*;
import com.material.site.dto.res.GetSiteCountRes;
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
import com.material.site.dto.res.GetSiteCountResOld;
import com.material.site.dto.res.GetSiteResOld;
import com.material.site.service.SiteService;
import com.material.user.auth.dto.res.LoginRes;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/site")
@RequiredArgsConstructor
@Slf4j
public class SiteController {

    private final SiteService siteService;

    /** 내 현장 리스트 조회 (검색 + 페이징) */
    @GetMapping
    @Operation(summary = "내 현장 리스트 조회(내 회사의 현장 조회)")
    public ResponseEntity<ApiResponse<GetSiteCountResOld>> list(@AuthenticationPrincipal LoginRes user, GetSiteReq req) {
        log.info("내 현장 리스트 조회[list] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(siteService.getSiteListOld(user, req));
    }

    @GetMapping("/v2")
    @Operation(summary = "내 현장 리스트 조회(내 회사의 현장 조회) - lv2만 입장 가능")
    @PreAuthorize("@authz.lv2UserHasTheCompany(#user, #req.companyId)")
    public ResponseEntity<ApiResponse<GetSiteCountRes>> listV2(@AuthenticationPrincipal LoginRes user, GetSiteReq req) {
        log.info("내 현장 리스트 조회[listV2] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(siteService.getSiteList(user, req));
    }

    @GetMapping("/all")
    @Operation(summary = "현장 리스트 조회(회사 상관없이 모든 회사)")
    public ResponseEntity<ApiResponse<GetSiteCountResOld>> allList(GetSiteReq req) {
        log.info("현장 리스트 조회[all] 호출 - req : {}", req);
        return DefaultRes.build(siteService.getAllSiteList(req));
    }

    @GetMapping("/company")
    @Operation(summary = "회사별 현장 리스트 조회")
    public ResponseEntity<ApiResponse<GetSiteCountResOld>> getSiteListPerCompany(
            GetSiteListPerCompanyReq req
    ) {
        log.info("회사별 현장 리스트 조회[getSiteListPerCompany] 호출 - req : {}", req);
        return DefaultRes.build(siteService.getSiteListPerCompany(req));
    }

    /** 현장 상세 조회 */
    @GetMapping("/{id}")
    @Operation(summary = "현장 상세 조회 (그 현장에 속해야함, lv2 ~ lv5)")
    @PreAuthorize("@authz.lv2ToLv5UserInThisSite(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetSiteResOld>> get(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id) {
        log.info("현장 상세 조회[get] 호출 - user : {}, id : {}", user, id);
        return DefaultRes.build(siteService.getSiteDetail(id));
    }

    /** 현장 등록 */
    @PostMapping
    @Operation(summary = "현장 등록 (lv2 유저) - managers는 null로 넣으면 됨")
    @PreAuthorize("@authz.lv2UserHasTheCompany(#user, #req.companyId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetSiteResOld>> create(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody SetSiteReq req) {
        log.info("현장 등록[create] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(siteService.createSite(req));
    }

    /** 현장 정보 수정 */
    @PutMapping("/{id}")
    @Operation(summary = "현장 정보 수정(lv2 ~ lv3 유저 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.lv2ToLv3UserInThisSite(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetSiteResOld>> update(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody UpdSiteReq req) {
        log.info("현장 정보 수정[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(siteService.updateSite(id, req));
    }

    /** 현장 상태값 변경 (활성/비활성) */
    @DeleteMapping("/{id}")
    @Operation(summary = "현장 상태 값 변경 (lv2 유저만 가능, 그 현장에 속해야 함)")
    @PreAuthorize("@authz.lv2UserInThisSite(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetSiteResOld>> updateStatus(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody UpdStatusSiteReq req) {
        log.info("현장 상태 값 변경[updateStatus] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(siteService.updateStatusSite(id, req));
    }
    
    @PostMapping("/enterSite")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> enterSite(@AuthenticationPrincipal LoginRes user, @RequestBody EnterSiteReq req) {
        log.info("현장 입장[enterSite] 호출 - user : {}, req : {}", user, req);
        siteService.enterSite(user, req);
        return DefaultRes.buildSaveMsg();
    }
}
