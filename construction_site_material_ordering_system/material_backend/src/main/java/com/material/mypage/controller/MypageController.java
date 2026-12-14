package com.material.mypage.controller;

import com.material.mypage.dto.req.UpdCEONameReq;
import io.swagger.v3.oas.annotations.Operation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.mypage.dto.req.GetMypageReq;
import com.material.mypage.dto.res.GetMypageRes;
import com.material.mypage.service.MypageService;
import com.material.user.auth.dto.res.LoginRes;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/mypage")
@Tag(name = "마이페이지 API")
@RequiredArgsConstructor
@Slf4j
public class MypageController {

    private final MypageService mypageService;

    @GetMapping
    @Operation(summary = "권한 조회", description = "나의 권한(어디 회사 대표인지, 어디 현장 관리자인지, 어디 현장의 팀의 구성원인지) 조회")
    public ResponseEntity<ApiResponse<GetMypageRes>> get(@AuthenticationPrincipal LoginRes res) {
    	GetMypageReq req = new GetMypageReq();
    	req.setUid(res.getUid());
        log.info("마이페이지 get api 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), res, req);
        return DefaultRes.build(mypageService.getMypage(req, res));
    }

    @PatchMapping("/ceo/name")
    @Operation(summary = "마이페이지 ceo명 변경")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> updCEOName(@AuthenticationPrincipal LoginRes res, @RequestBody UpdCEONameReq req) {
        log.info("마이페이지 ceo명 변경[updCEOName] 호출 - 시간 : {}, user : {}, req : {}", LocalDateTime.now(), res, req);
        return DefaultRes.build(mypageService.updCEOName(res, req));
    }

//    @GetMapping("/role/list")
//    @Operation(description = "나의 권한(어디 회사 대표인지, 어디 현장 관리자인지, 어디 현장의 팀의 구성원인지")
//    public ResponseEntity<DefaultRes.ApiResponse<GetMyRoleRes>> getMyRole(@AuthenticationPrincipal LoginRes res) {
//        return DefaultRes.build(mypageService.getMyRole(res));
//    }

//    @GetMapping("/{id}")
//    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> get(@PathVariable Long id) {
//        return DefaultRes.build(memberService.getMemberDetail(id));
//    }
//
//    @PostMapping
//    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> create(@RequestBody SetMemberReq req) {
//        return DefaultRes.build(memberService.createMember(req));
//    }
//
//    @PutMapping("/{id}")
//    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> update(@PathVariable Long id, @RequestBody UpdMemberReq req) {
//        return DefaultRes.build(memberService.updateMember(id, req));
//    }
//
//    @DeleteMapping("/{id}")
//    public ResponseEntity<DefaultRes.ApiResponse<GetMemberRes>> updateStatus(@PathVariable Long id, @RequestBody UpdStatusMemberReq req) {
//        return DefaultRes.build(memberService.updateStatusMember(id, req));
//    }
}
