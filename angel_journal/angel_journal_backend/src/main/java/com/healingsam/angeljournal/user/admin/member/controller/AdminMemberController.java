package com.healingsam.angeljournal.user.admin.member.controller;

import com.healingsam.angeljournal.user.admin.member.dto.req.MemberAllowDenyReq;
import com.healingsam.angeljournal.user.admin.member.dto.req.MemberSendOutReq;
import com.healingsam.angeljournal.user.admin.member.dto.req.MemberTransferAdminReq;
import com.healingsam.angeljournal.user.admin.member.dto.res.MemberUsingListRes;
import com.healingsam.angeljournal.user.admin.member.service.AdminMemberService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
@Tag(name = "사용자 관련 관리")
public class AdminMemberController {

    private final AdminMemberService adminMemberService;

    @Operation(summary = "일지 사용 현황")
    @GetMapping("/member/using-list")
    public ResponseEntity<ApiResponse<MemberUsingListRes>> memberUsingList(
        @RequestParam Integer schoolOid,
        @AuthenticationPrincipal AuthenticationObject ao) {

        MemberUsingListRes response = adminMemberService.findMemberUsingList(schoolOid, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "사용자 내보내기")
    @PostMapping("/admin/member/send-out")
    public ResponseEntity<ApiResponse<Void>> memberSendOut(
        @RequestBody @Valid MemberSendOutReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        adminMemberService.sendOutMember(request, ao);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "관리자 권한 양도하기")
    @PostMapping("/admin/member/transfer-admin")
    public ResponseEntity<ApiResponse<Void>> memberTransferAdmin(
        @RequestBody @Valid MemberTransferAdminReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        adminMemberService.transferAdmin(request, ao);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "사용자 승인/반려")
    @PostMapping("/admin/member/allow-deny")
    public ResponseEntity<ApiResponse<Void>> memberAllowDeny(
        @RequestBody @Valid MemberAllowDenyReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        adminMemberService.allowDenyMember(request, ao);

        return DefaultRes.buildSuccess();
    }
}
