package com.healingsam.angeljournal.user.auth.controller;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.ConfigAuthWayRes;
import com.healingsam.angeljournal.owner.adminsettings.user.service.AdminUserManagementService;
import com.healingsam.angeljournal.user.auth.dto.req.FindIdAsEmailReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindIdAsPhoneReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindPwAsEmailReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindPwAsPhoneReq;
import com.healingsam.angeljournal.user.auth.dto.req.G5MemberVerifyReq;
import com.healingsam.angeljournal.user.auth.dto.req.OriginCheckReq;
import com.healingsam.angeljournal.user.auth.dto.req.PasswordModifyReq;
import com.healingsam.angeljournal.user.auth.dto.req.SignInReq;
import com.healingsam.angeljournal.user.auth.dto.req.SignUpReq;
import com.healingsam.angeljournal.user.auth.dto.res.FindIdRes;
import com.healingsam.angeljournal.user.auth.dto.res.FindPwRes;
import com.healingsam.angeljournal.user.auth.dto.res.G5MemberVerifyRes;
import com.healingsam.angeljournal.user.auth.dto.res.MemberDuplicationRes;
import com.healingsam.angeljournal.user.auth.dto.res.OriginRequireCheckRes;
import com.healingsam.angeljournal.user.auth.dto.res.ReissueRes;
import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.auth.service.AuthService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.medical.survey.sse.MedicalWaitingSseBroadcaster;
import com.healingsam.angeljournal.user.member.service.MemberService;
import com.healingsam.angeljournal.user.verification.email.req.EmailVerificationReq;
import com.healingsam.angeljournal.user.verification.email.service.EmailVerificationService;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.verification.sms.dto.req.SmsVerificationReq;
import com.healingsam.angeljournal.user.verification.sms.service.SmsVerificationService;
import com.healingsam.angeljournal.common.annotation.RateLimited;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
@Tag(name = "인증(Auth) API")
public class AuthController {

    private final AuthService authService;
    private final EmailVerificationService verificationService;
    private final SmsVerificationService smsVerificationService;
    private final MemberService memberService;
    private final AdminUserManagementService adminUserManagementService;
    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;

    @Value("${app.cookie.secure}")
    private boolean cookieSecure;

    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

    private final int COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 365; // 365일


    @Operation(summary = "천사방 계정 인증", description = "회원가입 시, 천사방 계정을 인증을 요청ll" +
        "합니다.")
    @PostMapping("/1004bang-check")
    public ResponseEntity<ApiResponse<G5MemberVerifyRes>> check1004bangMember(
        @RequestBody G5MemberVerifyReq request) {

        G5MemberVerifyRes response = authService.checkBang1004Member(request.getId(),
            request.getPassword(), null);

        return DefaultRes.build(response);
    }

    @Operation(summary = "로그인 ID 중복 체크", description = "로그인 ID 중복 여부를 확인합니다.")
    @PostMapping("/id-check")
    public ResponseEntity<ApiResponse<MemberDuplicationRes>> getMemberDuplication(
        @RequestParam String memberId) {
        if (memberId == null || memberId.isEmpty()) {
            throw new CommonException(ExceptionCode.MEMBER_ID_MISS);
        }

        boolean isDuplication = authService.findByMemberDuplication(memberId);

        MemberDuplicationRes response = MemberDuplicationRes.builder().memberId(memberId)
            .isDuplicate(isDuplication).build();

        return DefaultRes.build(response);
    }

    @Operation(summary = "휴대전화로 아이디 찾기")
    @PostMapping("/find-id/phone")
//    @RateLimited(maxRequests = 3, timeWindow = 300) // 5분에 3회 제한
    public ResponseEntity<ApiResponse<FindIdRes>> idFindAsPhone(
        @RequestBody @Valid FindIdAsPhoneReq request) {

        SmsVerificationReq smsReq = SmsVerificationReq.builder()
            .phoneNumber(request.getPhoneNumber()).code(request.getPhoneCode()).build();

        // 휴대전화 인증번호 인증
        smsVerificationService.verifyCode(smsReq);

        FindIdRes response = authService.findIdAsPhone(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "휴대전화로 비밀번호 찾기")
    @PostMapping("/find-pw/phone")
//    @RateLimited(maxRequests = 3, timeWindow = 300) // 5분에 3회 제한
    public ResponseEntity<ApiResponse<FindPwRes>> pwFindAsPhone(
        @RequestBody @Valid FindPwAsPhoneReq request) {

        SmsVerificationReq smsReq = SmsVerificationReq.builder()
            .phoneNumber(request.getPhoneNumber()).code(request.getPhoneCode()).build();

        // 휴대전화 인증번호 인증
        smsVerificationService.verifyCode(smsReq);

        FindPwRes response = authService.findPwAsPhone(request);

        return DefaultRes.build(response);
    }


    @Operation(summary = "이메일 주소로 아이디 찾기", description = "이메일 주소로 아이디 찾기를 요청합니다.")
    @PostMapping("/find-id/email")
    public ResponseEntity<ApiResponse<FindIdRes>> idFindAsEmail(
        @RequestBody @Valid FindIdAsEmailReq request) {

        EmailVerificationReq emailReq = EmailVerificationReq.builder().email(request.getEmail())
            .code(request.getEmailCode())
            .build();

        // 이메일 인증번호 인증
        verificationService.verifyCode(emailReq);

        FindIdRes response = authService.findIdAsEmail(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "이메일 주소로 비밀번호 찾기", description = "이메일 주소로 비밀번호 찾기를 요청합니다.")
    @PostMapping("/find-pw/email")
    public ResponseEntity<ApiResponse<FindPwRes>> pwFindAsEmail(
        @RequestBody @Valid FindPwAsEmailReq request) {

        EmailVerificationReq emailReq = EmailVerificationReq.builder().email(request.getEmail())
            .code(request.getEmailCode())
            .build();

        // 이메일 인증번호 인증
        verificationService.verifyCode(emailReq);

        FindPwRes response = authService.findPwAsEmail(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "비밀번호 변경", description = "인증이 완료된 후 새 비밀번호로 변경합니다.")
    @PutMapping("/pw")
    public ResponseEntity<ApiResponse<Void>> pwModify(
        @RequestBody @Valid PasswordModifyReq request) {

        authService.modifyPassword(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "사용자 등록", description = "천사일지 사용자를 등록합니다.")
    @PostMapping("/sign-up")
    public ResponseEntity<ApiResponse<Void>> signUp(@RequestBody @Valid SignUpReq request) {

        // 천사방 계정 한번더 체크
        authService.checkBang1004Member(request.getBang1004Id(),
            request.getBang1004Pw(), request.getBang1004MemberOid());

        G5Member g5Member = authService.getG5Member(request.getBang1004MemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_ID_NOT_FOUND));

        authService.addMember(request, g5Member);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "기존 천사일지 계정 확인")
    @PostMapping("/origin-check")
    public ResponseEntity<ApiResponse<Void>> originAuthCheck(@RequestBody OriginCheckReq request) {

        boolean response = authService.checkOriginAccount(request);

        if (!response) {
            throw new CommonException(ExceptionCode.AUTH_ORIGIN_ACCOUNT_NOT_EXISTS);
        }

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "천사일지 계정 인증 필요 여부 확인")
    @GetMapping("/origin-require-check")
    public ResponseEntity<ApiResponse<OriginRequireCheckRes>> originRequireCheck(
        @RequestParam Integer schoolOid) {

        boolean isRequire = authService.checkOriginRequire(schoolOid);

        OriginRequireCheckRes response = OriginRequireCheckRes.builder()
            .isRequire(isRequire ? YN.Y : YN.N).build();

        return DefaultRes.build(response);
    }

    @Operation(summary = "로그인", description = "천사일지 사용자 로그인을 요청합니다.")
    @PostMapping("/sign-in")
//    @RateLimited(maxRequests = 5, timeWindow = 60) // 1분에 5회 제한
    public ResponseEntity<ApiResponse<SignInRes>> signIn(@RequestBody @Valid SignInReq request,
        HttpServletRequest servletRequest, HttpServletResponse servletResponse) {

        SignInRes response = authService.login(request, servletRequest);

        String cookie = String.format(
            "refreshToken=%s; Path=/; HttpOnly; Max-Age=%d; SameSite=%s%s",
            response.getRefreshToken(),
            COOKIE_MAX_AGE,
            cookieSameSite,
            cookieSecure ? "; Secure" : ""
        );

        servletResponse.addHeader("Set-Cookie", cookie);

        return DefaultRes.build(response);
    }

//    @Operation(summary = "자동 로그인용")
//    @PostMapping("/sign-in/auto")
//    public ResponseEntity<ApiResponse<SignInRes>> signInAuto(@RequestBody @Valid SignInReq request,
//        HttpServletRequest servletRequest, HttpServletResponse servletResponse) {
//
//        String encryptKey = authService.key();
//        String id = AesUtils.decrypt(request.getId(), encryptKey);
//        String pw = AesUtils.decrypt(request.getPassword(), encryptKey);
//
//        request.setId(id);
//        request.setPassword(pw);
//
//        SignInRes response = authService.login(request, servletRequest);
//
//        String cookie = String.format(
//            "refreshToken=%s; Path=/; HttpOnly; Max-Age=%d; SameSite=%s%s",
//            response.getRefreshToken(),
//            COOKIE_MAX_AGE,
//            cookieSameSite,
//            cookieSecure ? "; Secure" : ""
//        );
//
//        servletResponse.addHeader("Set-Cookie", cookie);
//
//        return DefaultRes.build(response);
//    }

    @Operation(summary = "토큰 재발급", description = "리프레시 토큰을 사용해 토큰을 재발급 합니다.")
    @PostMapping("/reissue")
    public ResponseEntity<ApiResponse<ReissueRes>> reissue(HttpServletRequest request,
        HttpServletResponse servletResponse) {

        ReissueRes response = authService.reissue(request);

        String cookie = String.format(
            "refreshToken=%s; Path=/; HttpOnly; Max-Age=%d; SameSite=%s%s",
            response.getRefreshToken(),
            COOKIE_MAX_AGE,
            cookieSameSite,
            cookieSecure ? "; Secure" : ""
        );

        servletResponse.addHeader("Set-Cookie", cookie);

        return DefaultRes.build(response);
    }

    @Operation(summary = "로그아웃", description = "사용자 로그아웃을 처리합니다.")
    @PostMapping("/sign-out")
    public ResponseEntity<ApiResponse<Void>> signOut(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String accessToken = authHeader.substring(7);
            authService.logout(accessToken);
        }
        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "클라이언트용 암호화 key 요청")
    @GetMapping("/key")
    public ResponseEntity<ApiResponse<String>> getKey() {
        return DefaultRes.build(authService.key());
    }

    @Operation(summary = "텍스트 복호화( body: {text: 문자열} )")
    @PostMapping("/decode")
    public ResponseEntity<ApiResponse<String>> textDecode(
        @RequestBody Decode request) {

        return DefaultRes.build(authService.decodeText(request.getText()));
    }

    @Operation(summary = "계정 찾기 방법 조회")
    @GetMapping("/auth-way")
    public ResponseEntity<ApiResponse<ConfigAuthWayRes>> authWay() {

        ConfigAuthWayRes authWay = adminUserManagementService.findAuthWay();

        return DefaultRes.build(authWay);
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class Decode {

        @NotBlank
        private String text;
    }

    @PostMapping("/test/sse-broadcast")
    public void testBroadcast(
        @RequestParam Integer schoolOid,
        @RequestParam String event
    ) {
//        medicalWaitingSseBroadcaster.broadcast(schoolOid, event);
    }
}
