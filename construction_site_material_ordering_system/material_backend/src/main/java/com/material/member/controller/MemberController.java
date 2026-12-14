package com.material.member.controller;

import com.material.member.dto.req.*;
import io.swagger.v3.oas.annotations.Operation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.member.dto.res.BulkUpdMemberExposureRes;
import com.material.member.dto.res.GetMemberCountRes;
import com.material.member.dto.res.GetMemberRes;
import com.material.member.service.MemberService;
import com.material.user.auth.dto.res.LoginRes;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/member")
@RequiredArgsConstructor
@Slf4j
public class MemberController {

    private final MemberService memberService;

    @GetMapping
    @Operation(summary = "멤버 목록 조회 (lv2 ~ lv4, 현장에 소속되어있어야 함)")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<ApiResponse<GetMemberCountRes>> list(
            @AuthenticationPrincipal LoginRes user,
            @Valid GetMemberReq req) {
        log.info("멤버 목록 조회[list] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(memberService.getMemberList(req));
    }

    @PostMapping("/{id}")
    @Operation(summary = "멤버 상세 정보 조회 (lv2 ~ lv4, 현장에 소속되어있어야 함)")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> get(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody @Valid GetMemberDetailReq req) {
        log.info("멤버 상세 정보 조회[get] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(memberService.getMemberDetail(id, req));
    }

//    @PostMapping
//    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> create(@RequestBody SetMemberReq req) {
//        return DefaultRes.build(memberService.createMember(req));
//    }

    @PutMapping("/{id}")
    @Operation(summary = "멤버 정보 수정 (lv3, 현장에 소속되어있어야 함)")
    @PreAuthorize("@authz.lv3UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> update(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody UpdMemberReq req) {
        log.info("멤버 정보 수정[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(memberService.updateMember(id, req));
    }

    @PutMapping("/role")
    @Operation(summary = "권한 수정 (lv2 ~ lv4, 현장에 소속되어야 함)")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> updateRole(@AuthenticationPrincipal LoginRes user, @RequestBody @Valid UpdMemberRoleReq req) {
        log.info("권한 수정 (lv2 ~ lv4, 현장에 소속되어야 함) - user : {}, req : {}", user, req);
        return DefaultRes.build(memberService.updateRole(user, req));
    }

    @PutMapping("/role/bulk-exposure")
    @Operation(summary = "노출 권한 일괄 수정 (lv2 ~ lv4, Lv4/Lv5 승인 멤버 대상)")
    @PreAuthorize("@authz.lv2ToLv4UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<BulkUpdMemberExposureRes>> bulkUpdateExposure(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody @Valid BulkUpdMemberExposureReq req) {
        log.info("노출 권한 일괄 수정[bulkUpdateExposure] - user : {}, req : {}", user, req);
        return DefaultRes.build(memberService.bulkUpdateExposure(user, req));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "승인, 거절 (lv2 ~ lv3, 현장에 소속되어야 함)")
    @PreAuthorize("@authz.lv2ToLv3UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> updateStatus(@AuthenticationPrincipal LoginRes user, @PathVariable Long id, @RequestBody @Valid UpdStatusMemberReq req) {
        log.info("승인, 거절 호출 [updateStatus] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(memberService.updateStatusMember(user, id, req));
    }
}
