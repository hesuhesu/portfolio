package com.material.admin.company.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.admin.company.dto.req.GetAdmCompanyReq;
import com.material.admin.company.dto.res.GetAdmCompanyCountRes;
import com.material.admin.company.service.AdmCompanyService;
import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.company.dto.req.UpdCompanyReq;
import com.material.company.dto.req.UpdStatusCompanyReq;
import com.material.company.dto.res.GetCompanyRes;
import com.material.user.auth.dto.res.LoginRes;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/adm/company")
@RequiredArgsConstructor
@Tag(name = "관리자 회사관리 API")
@Slf4j
public class AdmCompanyController {

	private final AdmCompanyService admCompanyService;

	@Operation(summary = "회사관리 목록조회", description = "회사관리 페이지에서 회사목록을 조회한다.")
    @GetMapping
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<ApiResponse<GetAdmCompanyCountRes>> list(@AuthenticationPrincipal LoginRes user, GetAdmCompanyReq req) {
        log.info("관리자 회사관리 목록조회[list] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(admCompanyService.getAdmCompanyList(req));
    }

	@GetMapping("/{id}")
    @PreAuthorize("@authz.lv1User(#user) or @authz.lv2UserHasTheCompany(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> get(@AuthenticationPrincipal LoginRes user,@PathVariable Long id) {
        log.info("관리자 회사 상세정보[get] 호출 - user : {}, id : {}", user, id);
        return DefaultRes.build(admCompanyService.getDetailCompany(user, id));
    }

//    @PostMapping
//    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> create(@AuthenticationPrincipal LoginRes user,@RequestBody SetCompanyReq req) {
//        return DefaultRes.build(admCompanyService.createCompany(user, req));
//    }

    @PutMapping("/{id}")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> update(@AuthenticationPrincipal LoginRes user,@PathVariable Long id, @RequestBody UpdCompanyReq req) {
        log.info("관리자 회사 업데이트[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(admCompanyService.updateCompany(user, id, req));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<GetCompanyRes>> updateStatus(@AuthenticationPrincipal LoginRes user,@PathVariable Long id, @RequestBody UpdStatusCompanyReq req) {
        log.info("관리자 회사 상태 업데이트[updateStatus] 호출 - user : {}, id : {}, req : {}", user, id , req);
        return DefaultRes.build(admCompanyService.updateStatusCompany(user, id, req));
    }

}

