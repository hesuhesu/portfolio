package com.material.company.controller;

import java.util.List;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.common.DefaultRes;
import com.material.company.dto.req.GetCompanyReq;
import com.material.company.dto.req.SetCompanyReq;
import com.material.mypage.dto.req.UpdCEONameReq;
import com.material.company.dto.req.UpdCompanyReq;
import com.material.company.dto.req.UpdStatusCompanyReq;
import com.material.company.dto.res.GetCompanyRes;
import com.material.company.service.CompanyService;
import com.material.user.auth.dto.res.LoginRes;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/company")
@Tag(name = "회사관리 API")
@Slf4j
public class CompanyController {

    private final CompanyService companyService;

    @Operation(summary = "회사 목록 조회 - 시스템 관리자 용", description = "회사 목록 조회")
    @PreAuthorize("@authz.lv1User(#user)")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<List<GetCompanyRes>>> list(@AuthenticationPrincipal LoginRes user, GetCompanyReq req) {
        log.info("회사 목록 조회 - 시스템 관리자 용[list] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(companyService.getListCompany(user, req));
    }

    @GetMapping("/{id}")
    @Operation(summary = "회사 상세 조회 - 시스템 관리자 or CEO(인자로 준 회사를 소유하고 있어야함)", description = "회사 조회")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> get(@AuthenticationPrincipal LoginRes user,@PathVariable Long id) {
        // 직접 권한 체크
        log.info("회사 상세 조회 - 시스템 관리자 or CEO(인자로 준 회사를 소유하고 있어야함)[get] 호출 - user : {}, id : {}", user, id);
        log.info("=== 권한 체크 시작 ===");
        log.info("사용자: {}", user);
        log.info("요청 회사 ID: {}", id);
        
        boolean hasPermission = false;
        String reason = "";
        
        // 1. 시스템 관리자 체크
        if (user != null && user.getAdminYn() != null && user.getAdminYn().equals("Y")) {
            hasPermission = true;
            reason = "시스템 관리자";
            log.info("권한 허용: {}", reason);
        }
        
        // 2. 회사 소유자 체크 (관리자가 아닌 경우에만)
        if (!hasPermission && user != null && user.getUid() != null) {
            try {
                Long myCompanyId = companyService.getMyCompanyId(user.getUid());
                log.info("내 회사 ID: {}", myCompanyId);
                
                if (myCompanyId != null && myCompanyId.equals(id)) {
                    hasPermission = true;
                    reason = "회사 소유자";
                    log.info("권한 허용: {}", reason);
                } else {
                    reason = "회사 소유자가 아님 (내 회사: " + myCompanyId + ", 요청 회사: " + id + ")";
                    log.info("권한 거부: {}", reason);
                }
            } catch (Exception e) {
                reason = "회사 정보 조회 실패: " + e.getMessage();
                log.error("권한 체크 오류: {}", reason);
                e.printStackTrace();
            }
        }
        
        if (!hasPermission) {
            log.warn("=== 403 에러 발생 ===");
            log.warn("사유: {}", reason);
            throw new org.springframework.security.access.AccessDeniedException("접근 권한이 없습니다: " + reason);
        }
        
        log.info("=== 권한 체크 통과 ===");
        return DefaultRes.build(companyService.getDetailCompany(user, id));
    }

    @PostMapping
    @Operation(summary = "회사 등록 요청")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> create(@AuthenticationPrincipal LoginRes user,@RequestBody SetCompanyReq req) {
        log.info("회사등록 요청[create] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(companyService.createCompany(user, req));
    }

    @Operation(summary = "회사 상세 정보 변경 - lv2 유저만 가능(인자로 준 회사를 소유하고 있어야함)")
    @PutMapping("/{id}")
    @PreAuthorize("@authz.lv2UserHasTheCompany(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> update(@AuthenticationPrincipal LoginRes user,@PathVariable Long id, @RequestBody UpdCompanyReq req) {
        log.info("회사 상세 정보 변경[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(companyService.updateCompany(user, id, req));
    }

    @Operation(summary = "회사 활성화 / 비활성화 - 시스템 관리자만 가능", description = "level 2(CEO) 사용자는 회사 비활성화 불가")
    @DeleteMapping("/{id}")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> updateStatus(@AuthenticationPrincipal LoginRes user,@PathVariable Long id, @RequestBody UpdStatusCompanyReq req) {
        // 추가 로그
        log.info("=== 회사 상태 변경 요청 ===");
        log.info("사용자: {} (adminYn: {})", user.getUname(), user.getAdminYn());
        log.info("회사 ID: {}", id);
        log.info("변경할 상태: {}", req.getStatus());
        
        // 권한 체크 - 시스템 관리자만 가능
        if (user == null || user.getAdminYn() == null || !user.getAdminYn().equals("Y")) {
            log.warn("권한 없음: 시스템 관리자가 아님");
            //return DefaultRes.buildError("권한이 없습니다. 시스템 관리자만 회사 상태를 변경할 수 있습니다.");
        }
        
        return DefaultRes.build(companyService.updateStatusCompany(user, id, req));
    }

    @Operation(summary = "회사 ceo 명 변경 lv2 유저만 가능(인자로 준 회사를 소유하고 있어야함)")
    @PatchMapping("/ceo/{id}")
    @PreAuthorize("@authz.lv2UserHasTheCompany(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> updateCEOName(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id,
            @RequestBody UpdCEONameReq req
    ) {
        log.info("회사 ceo 명 변경[updateCEOName] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(companyService.updateCEOName(id ,req));
    }
}
