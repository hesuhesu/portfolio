package com.hanahearing.user.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.Terms;
import com.hanahearing.domain.User;
import com.hanahearing.user.dto.*;
import com.hanahearing.user.service.TermsService;
import com.hanahearing.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/user/")
@Tag(name = "사용자", description = "")
public class UserController {

    private final UserService userService;
    private final TermsService termsService;

    // 회원 가입
    @PostMapping("/signup")
    @Operation(summary = "회원가입")
    public ResponseEntity<?> signUp(@RequestBody @Valid SignUpRequest request) {
        return DefaultRes.build(userService.signUp(request), "회원 가입 완료(승인 대기)");
    }

    @GetMapping("/find-terms")
    @Operation(summary = "약관 목록 찾기")
    public ResponseEntity<List<Terms>> findTerms() {
        return DefaultRes.build(termsService.findTerms());
    }

    @GetMapping("/check-id")
    @Operation(summary = "ID 중복 확인")
    public ResponseEntity<Boolean> checkUserId(@RequestParam String loginId) {
        return DefaultRes.build(userService.isUserIdAvailable(loginId), "ID 사용 가능");
    }

    // 사용X
/*    @GetMapping("/check-email")
    @Operation(summary = "email 중복 확인")
    public ResponseEntity<?> checkEmail(@RequestParam String email) {
        if (userService.isEmailAvailable(email))
            System.out.println("email 중복");
        return ResponseEntity.ok(userService.isEmailAvailable(email));
    }*/


    @GetMapping("/auth-code/send/join/{email}")
    @Operation(summary = "회원가입 시 email로 인증번호 전송", description = "해당하는 이메일로 6자리의 인증코드 전송")
    public ResponseEntity<?> checkEmailAuthCodeForJoin(@PathVariable(value = "email") String email) {
        userService.checkEmailAuthCodeForJoin(email);
        return DefaultRes.buildCreateMsg();
    }

    @GetMapping("/auth-code/send/missing/{email}")
    @Operation(summary = "ID나 비밀번호 찾기 시 email로 인증번호 전송", description = "해당하는 이메일로 6자리의 인증코드 전송")
    public ResponseEntity<?> checkEmailAuthCodeForMissing(@PathVariable(value = "email") String email) {
        userService.checkEmailAuthCodeForMissing(email);
        return DefaultRes.buildCreateMsg();
    }

    @GetMapping("/auth-code/verify/{email}")
    @Operation(summary = "email 인증번호 검증", description = "해당 인증코드를 검증하여 유효하면 true반환 유효하지 않으면 false반환, 한번 true반환에 성공하면 인증코드는 캐시에서 지움")
    public ResponseEntity<String> verifyEmailAuthCode(@PathVariable(value = "email") String email, @RequestParam(value = "code") String code) {
        return DefaultRes.build(userService.verifyEmailAuthCode(email, code));
    }

    @PostMapping("/auth-code/find/{email}")
    @Operation(summary = "email로 로그인 ID 찾기", description = "이메일을 입력하면 로그인 ID 반환")
    public ResponseEntity<String> getLoginIdByEmail(@PathVariable(value = "email") String email) {
        return DefaultRes.build(userService.getLoginIdByEmail(email));
    }

    @PostMapping("/auth-code/update")
    @Operation(summary = "비밀번호 변경", description = "")
    public ResponseEntity<?> updateNewPassword(@RequestBody @Valid UpdatePasswordReq req) {
        userService.updateNewPassword(req);
        return DefaultRes.buildUpdateMsg();
    }

    @GetMapping("/pending/hq")
    // @PreAuthorize("hasRole('HQ')")
    @Operation(summary = "승인 대기 중인 가맹점주 조회 - 본점용")
    public ResponseEntity<FindPendingUserRes> getPendingFranchiseOwnerApplicants(@AuthenticationPrincipal User user, FindAccountReq req) {
        return DefaultRes.build(userService.getPendingFranchiseOwnerApplicants(user, req));
    }

    @GetMapping("/pending/franchise")
    // @PreAuthorize("hasRole('STORE')")
    @Operation(summary = "승인 대기 중인 회원 조회 - 가맹점주용")
    public ResponseEntity<FindPendingUserRes> getPendingEmployeeApplicants(@AuthenticationPrincipal User user, FindAccountReq req) {
        return DefaultRes.build(userService.getPendingEmployeeApplicants(user, req));
    }

    // 계정 수락
    @PutMapping("/status")
    @Operation(summary = "회원가입 승인 또는 수락")
    public ResponseEntity<?> updateUserStatus(@AuthenticationPrincipal User user, @RequestBody @Valid UpdateUserStatusReq req) {
        userService.updateUserStatus(user, req);
        return DefaultRes.buildUpdateMsg();
    }

    // 회원 조회
    @GetMapping
    @Operation(summary = "전체 회원 조회")
    public ResponseEntity<?> getAllUsers() {
        return DefaultRes.build(userService.getAllUsers());
    }

    @GetMapping("/approved")
    @Operation(summary = "승인된 회원 조회")
    public ResponseEntity<?> getApprovedUsers() {
        return DefaultRes.build(userService.getApprovedUsers());
    }

    @PostMapping(value = "/signFile/{userId}" ,  consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "유저 서명 파일 등록/수정")
    public ResponseEntity<?> updateUserSignFile(
        @PathVariable Long userId,
        @RequestPart(required = true) MultipartFile file) {
        userService.updateUserFile(userId, file);
        return DefaultRes.buildSaveMsg();
    }

    @PostMapping("/myInfo")
    @Operation(summary = "본인 회원정보 수정")
    public ResponseEntity<?> updateMyInfo(
        @AuthenticationPrincipal User user,
        @RequestBody UpdateUserInfoReq req) {

        req.setUserId(user.getUserId());

        userService.updateMyInfo(req);
        return DefaultRes.buildSaveMsg();
    }

    @PostMapping("/myPassword")
    @Operation(summary = "본인 비밀번호 변경 (로그인 상태)")
    public ResponseEntity<?> changeMyPassword(
        @AuthenticationPrincipal User user,
        @RequestBody @Valid ChangeMyPasswordReq req) {
        userService.changeMyPassword(user, req);
        return DefaultRes.buildUpdateMsg();
    }

    @GetMapping("/signFile/{userId}")
    @Operation(summary = "유저 사인파일 조회")
    public ResponseEntity<?> downloadUserSignFile(@PathVariable Long userId) {

        return DefaultRes.build(userService.downloadUserSignFile(userId));
    }

    @GetMapping("/validateUserInfo")
    @Operation(summary = "유저 정보 검증", description = "오류 안뜨고 넘어가면 정상")
    public ResponseEntity<?> validateUserInfo(@RequestParam(value = "loginId") String loginId,
        @RequestParam(value = "email") String email,
        @RequestParam(value = "name") String name) {

        userService.validateUserInfo(loginId, email,name);

        return DefaultRes.build();
    }

}
