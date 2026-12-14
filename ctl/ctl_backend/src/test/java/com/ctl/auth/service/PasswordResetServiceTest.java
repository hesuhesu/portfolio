package com.ctl.auth.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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
import com.ctl.common.model.MemberRole;
import com.ctl.common.model.MemberStatus;
import com.ctl.common.model.PasswordResetVerification;
import java.time.LocalDateTime;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
@DisplayName("비밀번호 재설정 서비스")
class PasswordResetServiceTest {

    @Mock
    private AuthMapper authMapper;

    @Mock
    private PasswordResetVerificationMapper passwordResetVerificationMapper;

    @Mock
    private VerificationCodeGenerator verificationCodeGenerator;

    @Mock
    private PasswordResetEmailNotifier passwordResetEmailNotifier;

    @Mock
    private MemberAccountStatusValidator memberAccountStatusValidator;

    @InjectMocks
    private PasswordResetService passwordResetService;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    private Member member;

    @BeforeEach
    void setUp() {
        passwordResetService = new PasswordResetService(
                authMapper,
                passwordResetVerificationMapper,
                passwordEncoder,
                verificationCodeGenerator,
                passwordResetEmailNotifier,
                memberAccountStatusValidator
        );

        member = Member.builder()
                .id(2L)
                .loginId("hong12")
                .identifyKey("22222222-2222-2222-2222-222222222222")
                .name("홍길동")
                .email("hong@example.com")
                .role(MemberRole.USER)
                .status(MemberStatus.ACTIVE)
                .build();
    }

    @Nested
    @DisplayName("sendVerificationCode")
    class SendVerificationCode {

        @Test
        @DisplayName("loginId+email 일치 시 OTP 기록 저장 후 메일 발송")
        void sendsCodeWhenMemberMatches() {
            when(authMapper.findByLoginIdAndEmail("hong12", "hong@example.com"))
                    .thenReturn(Optional.of(member));
            when(verificationCodeGenerator.generate()).thenReturn("482910");

            passwordResetService.sendVerificationCode(PasswordResetSendCodeReq.builder()
                    .loginId("hong12")
                    .email("hong@example.com")
                    .build());

            verify(memberAccountStatusValidator).validateActive(member);

            ArgumentCaptor<PasswordResetVerification> captor =
                    ArgumentCaptor.forClass(PasswordResetVerification.class);
            verify(passwordResetVerificationMapper).insert(captor.capture());

            PasswordResetVerification saved = captor.getValue();
            assertThat(saved.getMemberId()).isEqualTo(2L);
            assertThat(saved.getRecipientEmail()).isEqualTo("hong@example.com");
            assertThat(saved.getAuthCodeHash()).isNotBlank();
            assertThat(saved.getExpiresAt()).isAfter(LocalDateTime.now());

            verify(passwordResetEmailNotifier).sendVerificationCode(
                    eq(member),
                    eq("482910"),
                    eq("hong@example.com"),
                    eq(5)
            );
        }

        @Test
        @DisplayName("loginId+email 불일치 시 EMPTY_LOGIN_INFO")
        void throwsWhenMemberNotFound() {
            when(authMapper.findByLoginIdAndEmail(anyString(), anyString()))
                    .thenReturn(Optional.empty());

            assertThatThrownBy(() -> passwordResetService.sendVerificationCode(
                    PasswordResetSendCodeReq.builder()
                            .loginId("unknown")
                            .email("none@example.com")
                            .build()
            )).isInstanceOf(CommonExceptions.class);

            verify(passwordResetVerificationMapper, never()).insert(any());
            verify(passwordResetEmailNotifier, never()).sendVerificationCode(
                    any(), anyString(), anyString(), anyInt()
            );
        }
    }

    @Nested
    @DisplayName("verifyVerificationCode")
    class VerifyVerificationCode {

        @Test
        @DisplayName("유효한 OTP면 예외 없이 통과")
        void passesWithValidCode() {
            String plainCode = "482910";
            PasswordResetVerification verification = pendingVerification(plainCode);

            when(authMapper.signIn("hong12")).thenReturn(Optional.of(member));
            when(passwordResetVerificationMapper.findLatestPendingByMemberId(2L))
                    .thenReturn(Optional.of(verification));

            passwordResetService.verifyVerificationCode(PasswordResetVerifyCodeReq.builder()
                    .loginId("hong12")
                    .code(plainCode)
                    .build());

            verify(memberAccountStatusValidator).validateActive(member);
        }

        @Test
        @DisplayName("만료된 OTP면 AUTH_FAIL")
        void failsWhenExpired() {
            PasswordResetVerification verification = PasswordResetVerification.builder()
                    .id(10L)
                    .memberId(2L)
                    .authCodeHash(passwordEncoder.encode("482910"))
                    .expiresAt(LocalDateTime.now().minusMinutes(1))
                    .build();

            when(authMapper.signIn("hong12")).thenReturn(Optional.of(member));
            when(passwordResetVerificationMapper.findLatestPendingByMemberId(2L))
                    .thenReturn(Optional.of(verification));

            assertThatThrownBy(() -> passwordResetService.verifyVerificationCode(
                    PasswordResetVerifyCodeReq.builder()
                            .loginId("hong12")
                            .code("482910")
                            .build()
            )).isInstanceOf(CommonExceptions.class);
        }
    }

    @Nested
    @DisplayName("confirmPasswordReset")
    class ConfirmPasswordReset {

        @Test
        @DisplayName("비밀번호 확인 불일치 시 NOT_MATCHED_PWD")
        void failsWhenConfirmMismatch() {
            assertThatThrownBy(() -> passwordResetService.confirmPasswordReset(
                    PasswordResetConfirmReq.builder()
                            .loginId("hong12")
                            .code("482910")
                            .newPassword("Pass1234!")
                            .confirmPassword("Different1!")
                            .build()
            )).isInstanceOf(CommonExceptions.class);
        }

        @Test
        @DisplayName("유효 OTP면 비밀번호 변경 후 기록 used 처리")
        void updatesPasswordAndMarksVerificationUsed() {
            String plainCode = "482910";
            PasswordResetVerification verification = pendingVerification(plainCode);
            verification.setId(10L);

            when(authMapper.signIn("hong12")).thenReturn(Optional.of(member));
            when(passwordResetVerificationMapper.findLatestPendingByMemberId(2L))
                    .thenReturn(Optional.of(verification));

            passwordResetService.confirmPasswordReset(PasswordResetConfirmReq.builder()
                    .loginId("hong12")
                    .code(plainCode)
                    .newPassword("Pass1234!")
                    .confirmPassword("Pass1234!")
                    .build());

            verify(authMapper).updatePassword(eq(2L), eq(member.getIdentifyKey()), anyString());
            verify(passwordResetVerificationMapper).markUsed(10L);
        }
    }

    private PasswordResetVerification pendingVerification(String plainCode) {
        return PasswordResetVerification.builder()
                .memberId(2L)
                .recipientEmail("hong@example.com")
                .authCodeHash(passwordEncoder.encode(plainCode))
                .expiresAt(LocalDateTime.now().plusMinutes(5))
                .build();
    }
}
