package com.healingsam.angeljournal.owner.adminsettings.user.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.UserUtils;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserApproveReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserDeleteReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.Admin1004BangUserUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.ConfigAuthWayUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserLoginHistoryRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.ConfigAuthWayRes;
import com.healingsam.angeljournal.owner.adminsettings.user.service.AdminUserManagementService;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.member.service.MemberService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/adminsettings/user")
@Tag(name = "관리자 > 회원정보 관리")
@PreAuthorize("@authUtils.isOwner()")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminUserManagementController {

    private final AdminUserManagementService adminUserManagementService;
    private final UserUtils userUtils;
    private final MemberService memberService;

    /**
     * 회원 검색
     *
     * @param request 검색 조건 (keyword, dbsts, limit, pageNo)
     * @return 회원 검색 결과 (data + totalCount + pagination)
     */
    @GetMapping("/search")
    @Operation(summary = "회원 검색", description = "통합 검색어와 사용여부 필터로 회원을 검색합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<AdminUserSearchWrapperRes>> searchMembers(
        @ParameterObject @Valid AdminUserSearchReq request) {

        // 키워드 분해
//        if (request.getKeyword() != null && !request.getKeyword().isEmpty() && !request.getKeyword()
//            .trim().isEmpty()) {
//            request.setWordList(Arrays.stream(request.getKeyword().trim().split("")).toList());
//        }

        AdminUserSearchWrapperRes response = adminUserManagementService.searchMembers(request);

        // 천사방 계정 정보 세팅
        if (response.getData() != null && !response.getData().isEmpty()) {
            adminUserManagementService.setBang1004Info(response.getData());
        }

        return DefaultRes.build(response);
    }

    @Operation(summary = "회원 목록 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @ParameterObject @Valid AdminUserSearchReq request, HttpServletResponse response)
        throws IOException {

        byte[] file = adminUserManagementService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_기간별_처치_누적집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    /**
     * 회원 다중 삭제
     *
     * @param request 삭제할 회원 OID 목록
     * @return 삭제 완료 메시지
     */
    @DeleteMapping("/members")
    @Operation(summary = "회원 다중 삭제", description = "선택한 회원들을 소프트 삭제(dbsts='D')합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteMembers(
        @RequestBody @Valid AdminUserDeleteReq request) {
        adminUserManagementService.deleteMembers(request);
        return DefaultRes.buildDeleteMsg();
    }

    /**
     * 회원 복구
     *
     * @param memberOid 복구할 회원 OID
     * @return 복구 완료 메시지
     */
    @PatchMapping("/members/{memberOid}/restore")
    @Operation(summary = "회원 복구", description = "삭제된 회원을 복구(dbsts='A')합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> restoreMember(
        @PathVariable @Positive Integer memberOid) {
        adminUserManagementService.restoreMember(memberOid);
        return DefaultRes.buildUpdateMsg();
    }

    /**
     * 회원정보 수정
     *
     * @param memberOid 수정할 회원 OID
     * @param request   수정 정보 (학교, 비밀번호, 이메일, 관리자메모)
     * @return 수정 완료 메시지
     */
    @PutMapping("/members/{memberOid}")
    @Operation(summary = "회원정보 수정",
        description = "회원의 학교정보, 비밀번호, 이메일, 관리자메모를 수정합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateMember(
        @PathVariable @Positive Integer memberOid,
        @RequestBody @Valid AdminUserUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {
        adminUserManagementService.updateMember(memberOid, request);
        return DefaultRes.buildUpdateMsg();
    }

    @PatchMapping("/members/{memberOid}/1004-bang")
    @Operation(summary = "회원 정보(천사방) 수정")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateMember1004BangInfo(
        @PathVariable @Positive Integer memberOid,
        @RequestBody @Valid Admin1004BangUserUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {

        Member member = memberService.findByOid(memberOid);

        adminUserManagementService.updateMember1004BangInfo(member, request);

        return DefaultRes.buildUpdateMsg();
    }

    /**
     * 회원 로그인 이력 조회
     *
     * @param memberOid 조회할 회원 OID
     * @return 로그인 이력 목록 (최근 1년, 최신순)
     */
    @GetMapping("/members/{memberOid}/login-history")
    @Operation(summary = "회원 로그인 이력 조회",
        description = "최근 1년간의 로그인 이력을 최신순으로 조회합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<List<AdminUserLoginHistoryRes>>> getLoginHistory(
        @PathVariable @Positive Integer memberOid) {
        List<AdminUserLoginHistoryRes> history = adminUserManagementService.getLoginHistory(
            memberOid);
        return DefaultRes.build(history);
    }

    /**
     * 인증 방식 설정 조회
     *
     * @return 인증 방식 설정 (EMAIL, SMS, EMAIL|SMS)
     */
    @GetMapping("/config/auth-way")
    @Operation(summary = "인증 방식 설정 조회", description = "현재 설정된 인증 방식을 조회합니다.")
    public ResponseEntity<DefaultRes.ApiResponse<ConfigAuthWayRes>> getAuthWayConfig() {
        ConfigAuthWayRes response = adminUserManagementService.findAuthWay();
        return DefaultRes.build(response);
    }

    /**
     * 인증 방식 설정 수정
     *
     * @param request 수정할 인증 방식 정보
     * @return 수정 완료 메시지
     */
    @PutMapping("/config/auth-way")
    @Operation(summary = "인증 방식 설정 수정",
        description = "인증 방식을 수정합니다. (EMAIL, SMS, EMAIL|SMS 중 하나)")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateAuthWayConfig(
        @RequestBody @Valid ConfigAuthWayUpdateReq request) {
        adminUserManagementService.modifyAuthWay(request);
        return DefaultRes.buildUpdateMsg();
    }

    @GetMapping("/real-user")
    @Operation(summary = "실시간 접속자 수")
    public ResponseEntity<DefaultRes.ApiResponse<Integer>> userCount() {
        int response = adminUserManagementService.realUserCount();
        return DefaultRes.build(response);
    }

    @PostMapping("/approve")
    @Operation(summary = "선생님 승인 대기 회원 승인 처리")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> approveUser(
        @RequestBody @Valid AdminUserApproveReq request) {

        adminUserManagementService.approveMember(request);

        return DefaultRes.buildSuccess();
    }
}
