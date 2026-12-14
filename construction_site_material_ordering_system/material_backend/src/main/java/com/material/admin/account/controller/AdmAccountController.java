package com.material.admin.account.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.admin.account.dto.req.GetAdmAccountReq;
import com.material.admin.account.dto.req.UpdUstatusAccount;
import com.material.admin.account.dto.res.GetAdmAccountCountRes;
import com.material.admin.account.service.AdmAccountService;
import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.user.auth.dto.res.LoginRes;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/adm/account")
@RequiredArgsConstructor
@Tag(name = "계정관리 API")
public class AdmAccountController {
    private static final Logger log = LoggerFactory.getLogger(AdmAccountController.class);

    private final AdmAccountService admAccountService;

    @Operation(summary = "계정관리 목록조회", description = "계정관리 페이지에서 계정 목록을 조회한다.")
    @GetMapping
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<ApiResponse<GetAdmAccountCountRes>> list(@AuthenticationPrincipal LoginRes user, GetAdmAccountReq req) {
        log.info("계정관리 목록조회 - user : {}, keyword : {}, gubun : {}, limit : {}, pageNo : {}", user.getUid(), req.getKeyword(), req.getGubun(), req.getLimit(), req.getPageNo());
        return DefaultRes.build(admAccountService.getAdmAccountList(req));
    }

    @Operation(summary = "관리자 계정 상태 변경", description = "여러 계정의 상태를 일괄 변경한다.")
    @PostMapping
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<ApiResponse<Void>> updAdmAccountUstatus(@AuthenticationPrincipal LoginRes user, @RequestBody UpdUstatusAccount req) {
        log.info("관리자 계정 상태 변경 - user : {}, uidList : {}, ustatus : {}", user.getUid(), req.getUidList(), req.getUstatus());
        admAccountService.updAdmAccountUstatus(req);

        return DefaultRes.buildUpdateMsg();
    }

}

