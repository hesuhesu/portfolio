package com.ctl.auth.service;

import com.ctl.auth.dto.req.PasswordResetConfirmReq;
import com.ctl.auth.dto.req.PasswordResetSendCodeReq;
import com.ctl.auth.dto.req.PasswordResetVerifyCodeReq;
import com.ctl.auth.mapper.AuthMapper;
import com.ctl.auth.mapper.PasswordResetVerificationMapper;
import com.ctl.auth.support.MemberAccountStatusValidator;
import com.ctl.auth.support.PasswordResetEmailNotifier;
import com.ctl.auth.support.VerificationCodeGenerator;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.model.PasswordResetVerification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

import static com.ctl.common.exception.enums.ExceptionEnum.AUTH_FAIL;
import static com.ctl.common.exception.enums.ExceptionEnum.EMPTY_LOGIN_INFO;
import static com.ctl.common.exception.enums.ExceptionEnum.NOT_MATCHED_PWD;

/** 비밀번호 재설정 — 인증번호 발송·검증·변경 */
@Service
@RequiredArgsConstructor
@Slf4j
public class PasswordResetService {

    private static final int VERIFICATION_CODE_TTL_MINUTES = 5;

    private final AuthMapper authMapper;
    private final PasswordResetVerificationMapper passwordResetVerificationMapper;
    private final PasswordEncoder passwordEncoder;
    private final VerificationCodeGenerator verificationCodeGenerator;
    private final PasswordResetEmailNotifier passwordResetEmailNotifier;
    private final MemberAccountStatusValidator memberAccountStatusValidator;

    /** loginId + email 일치 회원에게 OTP 발송 */
    @Transactional
    public void sendVerificationCode(PasswordResetSendCodeReq req) {
        String loginId = req.getLoginId().trim();
        String email = req.getEmail().trim();

        Member member = authMapper.findByLoginIdAndEmail(loginId, email)
                .orElseThrow(() -> new CommonExceptions(EMPTY_LOGIN_INFO));

        memberAccountStatusValidator.validateActive(member);

        String plainCode = verificationCodeGenerator.generate();
        String authCodeHash = passwordEncoder.encode(plainCode);
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(VERIFICATION_CODE_TTL_MINUTES);

        passwordResetVerificationMapper.insert(PasswordResetVerification.builder()
                .memberId(member.getId())
                .recipientEmail(email)
                .authCodeHash(authCodeHash)
                .expiresAt(expiresAt)
                .build());
        passwordResetEmailNotifier.sendVerificationCode(
                member,
                plainCode,
                email,
                VERIFICATION_CODE_TTL_MINUTES
        );
        log.info("비밀번호 재설정 인증번호 발송. loginId={}", loginId);
    }

    /** Step1 — 인증번호 검증 */
    @Transactional(readOnly = true)
    public void verifyVerificationCode(PasswordResetVerifyCodeReq req) {
        Member member = findMemberForVerification(req.getLoginId().trim());
        memberAccountStatusValidator.validateActive(member);

        PasswordResetVerification verification = findPendingVerification(member.getId());
        assertVerificationCodeValid(verification, req.getCode().trim());
    }

    /** Step2 — 인증번호 확인 후 비밀번호 변경 */
    @Transactional
    public void confirmPasswordReset(PasswordResetConfirmReq req) {
        if (!req.getNewPassword().equals(req.getConfirmPassword())) {
            throw new CommonExceptions(NOT_MATCHED_PWD);
        }

        String loginId = req.getLoginId().trim();
        Member member = findMemberForVerification(loginId);
        memberAccountStatusValidator.validateActive(member);

        PasswordResetVerification verification = findPendingVerification(member.getId());
        assertVerificationCodeValid(verification, req.getCode().trim());

        authMapper.updatePassword(
                member.getId(),
                member.getIdentifyKey(),
                passwordEncoder.encode(req.getNewPassword())
        );
        passwordResetVerificationMapper.markUsed(verification.getId());
        log.info("비밀번호 재설정 완료. loginId={}", loginId);
    }

    private Member findMemberForVerification(String loginId) {
        return authMapper.signIn(loginId)
                .orElseThrow(() -> new CommonExceptions(AUTH_FAIL));
    }

    private PasswordResetVerification findPendingVerification(Long memberId) {
        return passwordResetVerificationMapper.findLatestPendingByMemberId(memberId)
                .orElseThrow(() -> new CommonExceptions(AUTH_FAIL));
    }

    private void assertVerificationCodeValid(PasswordResetVerification verification, String plainCode) {
        if (verification.getAuthCodeHash() == null || verification.getAuthCodeHash().isBlank()) {
            throw new CommonExceptions(AUTH_FAIL);
        }
        if (verification.getExpiresAt() == null
                || LocalDateTime.now().isAfter(verification.getExpiresAt())) {
            throw new CommonExceptions(AUTH_FAIL);
        }
        if (!passwordEncoder.matches(plainCode, verification.getAuthCodeHash())) {
            throw new CommonExceptions(AUTH_FAIL);
        }
    }
}
