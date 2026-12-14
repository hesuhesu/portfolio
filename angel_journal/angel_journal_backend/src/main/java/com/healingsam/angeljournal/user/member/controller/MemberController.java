package com.healingsam.angeljournal.user.member.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.bang1004.service.Bang1004Service;
import com.healingsam.angeljournal.user.domain.MainExcelOption;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.member.dto.req.MainExcelOptionModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberAdminMemoModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberLoginLogReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberPasswordResetReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolOutReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolSaveReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSystemOutReq;
import com.healingsam.angeljournal.user.member.dto.res.MemberLoginLogRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberModifyRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberSchoolModifyRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberSchoolSaveRes;
import com.healingsam.angeljournal.user.member.service.MemberService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/member")
@Tag(name = "유저(Member)")
public class MemberController {

    private final Bang1004Service bang1004Service;
    private final MemberService memberService;

    @Value("${app.cookie.secure}")
    private boolean cookieSecure;

    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

    @Operation(summary = "내 정보 조회")
    @GetMapping("/{oid}")
    public ResponseEntity<ApiResponse<MemberRes>> memberDetail(
        @Parameter(description = "유저 oid") @PathVariable Integer oid,
        @AuthenticationPrincipal AuthenticationObject ao) {

        // 천사일지 유저 조회
        Member member = memberService.findByOid(oid);

        // 천사방 유저 조회
        G5Member g5Member = bang1004Service.findById(member.getBang1004MemberOid());

        MemberRes response = memberService.findMember(oid, g5Member, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "내 로그인 기록")
    @GetMapping("/{oid}/login-log")
    public ResponseEntity<ApiResponse<List<MemberLoginLogRes>>> memberLoginLog(
        @Parameter(description = "유저 oid") @PathVariable Integer oid,
        @ParameterObject @Valid MemberLoginLogReq request,
        @ParameterObject @Valid PaginationReq paginationReq,
        @AuthenticationPrincipal AuthenticationObject ao) {

        paginationReq.setOffset();
        request.setMemberOid(oid);

        List<MemberLoginLogRes> response = memberService.findMemberLoginLog(request, paginationReq,
            ao);

        return DefaultRes.build(response);
    }


    @Operation(summary = "유저 정보 수정")
    @PatchMapping("/{oid}")
    public ResponseEntity<ApiResponse<MemberModifyRes>> memberModify(
        @Parameter(description = "유저 oid") @PathVariable Integer oid,
        @RequestBody @Valid MemberModifyReq request) {

        request.setMemberOid(oid);

        if (request.getNewPassword() != null && request.getNewPassword2() != null
            && !request.getNewPassword().isEmpty() && !request.getNewPassword2().isEmpty()
        ) {
            if (!request.getNewPassword().equals(request.getNewPassword2())) {
                throw new CommonException("비밀번호와 비밀번호 확인 값이 일치하지 않습니다.", HttpStatus.BAD_REQUEST);
            }
        }

        Member member = memberService.findByOid(oid);

        G5Member g5Member = bang1004Service.readyUpdatePassword(member.getBang1004MemberOid(),
            request);

        MemberModifyRes response = memberService.modifyMember(member, g5Member);

        bang1004Service.updateMember(g5Member);

        return DefaultRes.build(response);
    }

    @Operation(summary = "소속 학교 추가")
    @PostMapping("/{oid}/school")
    public ResponseEntity<ApiResponse<MemberSchoolSaveRes>> memberSchoolAdd(
        @PathVariable Integer oid,
        @RequestBody @Valid MemberSchoolSaveReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setMemberOid(oid);

        MemberSchoolSaveRes response = memberService.addMySchool(request, ao);

        return DefaultRes.build(response);
    }


    @Operation(summary = "소속 학교 정보 수정")
    @PatchMapping("/{oid}/school")
    public ResponseEntity<ApiResponse<MemberSchoolModifyRes>> memberSchoolModify(
        @Parameter(description = "유저 oid") @PathVariable Integer oid,
        @RequestBody @Valid MemberSchoolModifyReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setMemberOid(oid);

        MemberSchoolModifyRes response = memberService.modifyMySchool(request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 대기 처리(떠나기)")
    @PostMapping("/{oid}/school/out")
    public ResponseEntity<ApiResponse<Void>> memberSchoolOut(
        @Parameter(description = "유저 oid") @PathVariable Integer oid,
        @RequestBody @Valid MemberSchoolOutReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setMemberOid(oid);

        memberService.outSchool(request, ao);

        return DefaultRes.buildSuccess();
    }

    //    @PreAuthorize("@authUtils.isSchoolMember()")
    @Operation(summary = "천사일지 사용 해체")
    @PostMapping("/{oid}/quit")
    public ResponseEntity<ApiResponse<Void>> memberQuit(@PathVariable Integer oid,
        @RequestBody @Valid MemberSystemOutReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setMemberOid(oid);

        memberService.outSystem(request, ao);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "[OWNER 전용] 회원 비밀번호 초기화",
        description = "OWNER 권한을 가진 관리자가 특정 회원의 비밀번호를 초기화합니다.")
    @PreAuthorize("@authUtils.isOwner()")
    @PatchMapping("/password-reset")
    public ResponseEntity<ApiResponse<Void>> resetMemberPassword(
        @RequestBody @Valid MemberPasswordResetReq request) {

        memberService.resetPasswordByOwner(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "[OWNER 전용] 회원 관리자 메모 수정",
        description = "OWNER 권한을 가진 관리자가 특정 회원의 관리자 메모를 수정합니다. NULL 또는 빈 문자열로 메모를 삭제할 수 있습니다.")
    @PreAuthorize("@authUtils.isOwner()")
    @PatchMapping("/{oid}/admin-memo")
    public ResponseEntity<ApiResponse<Void>> updateAdminMemo(
        @Parameter(description = "회원 OID", required = true) @PathVariable Integer oid,
        @RequestBody @Valid MemberAdminMemoModifyReq request) {

        request.setOid(oid);
        memberService.modifyAdminMemo(request.getOid(), request.getAdminMemo());

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "로그아웃")
    @PostMapping("/sign-out")
    public ResponseEntity<ApiResponse<Void>> signOut(HttpServletResponse servletResponse) {

        memberService.logout();

        String cookie = String.format(
            "refreshToken=; Path=/; HttpOnly; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=%s%s",
            cookieSameSite,
            cookieSecure ? "; Secure" : ""
        );

        servletResponse.addHeader("Set-Cookie", cookie);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "로그인 통계 업데이트")
    @PostMapping("/login-stat")
    public ResponseEntity<ApiResponse<Void>> memberLoginStatMemUpdate() {

        memberService.setLoginStatic();

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "메인페이지 엑셀 옵션 조회 (없으면 생성 후 조회)")
    @GetMapping("/main-excel-option")
    public ResponseEntity<ApiResponse<MainExcelOption>> mainExcelOptionDetails() {

        MainExcelOption response = memberService.findMainExcelOption();

        return DefaultRes.build(response);
    }

    @Operation(summary = "메인페이지 엑셀 옵션 수정")
    @PatchMapping("/main-excel-option")
    public ResponseEntity<ApiResponse<MainExcelOption>> mainExcelOptionModify(
        @RequestBody @Valid MainExcelOptionModifyReq request) {

        MainExcelOption response = memberService.updateMainExcelOption(request);

        return DefaultRes.build(response);
    }
}
