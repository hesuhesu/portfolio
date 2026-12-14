package com.hanahearing_mobile.auth.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing_mobile.auth.dto.MoAppCodeOtpLoginRow;
import com.hanahearing_mobile.auth.dto.request.MobileLoginRequest;
import com.hanahearing_mobile.auth.dto.response.MobileLoginResponse;
import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.common.config.security.TokenProvider;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.time.LocalDateTime;
import java.util.Set;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class AuthenticationServiceTest {

	private static final int OTP_EXPIRY_MINUTES = 3;

	@Mock
	private MoAppCodeAuthMapper moAppCodeAuthMapper;

	@Mock
	private TokenProvider tokenProvider;

	@InjectMocks
	private AuthenticationService authenticationService;

	private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

	@BeforeEach
	void setUp() {
		ReflectionTestUtils.setField(authenticationService, "otpExpiryMinutes", OTP_EXPIRY_MINUTES);
	}

	@Test
	void login_validOtp_returnsTokensAndMarksOtpUsed() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp("123456");

		MoAppCodeOtpLoginRow otpRow = new MoAppCodeOtpLoginRow();
		otpRow.setAppCodeOtpHistoryId(10L);
		otpRow.setAppCodeId(1L);
		otpRow.setCustomerId(52736L);
		otpRow.setCode("abc123xyz0");
		otpRow.setOtp("123456");

		when(moAppCodeAuthMapper.selectValidOtpByOtp("123456", OTP_EXPIRY_MINUTES)).thenReturn(otpRow);
		when(moAppCodeAuthMapper.markOtpUsed(10L)).thenReturn(1);
		when(tokenProvider.generateToken(any(MobileAppPrincipal.class), eq(0L)))
				.thenReturn("access-token")
				.thenReturn("refresh-token");

		MobileLoginResponse response = authenticationService.login(request);

		assertThat(response.getCode()).isEqualTo("abc123xyz0");
		assertThat(response.getAccessToken()).isEqualTo("access-token");
		assertThat(response.getRefreshToken()).isEqualTo("refresh-token");
		assertThat(response.isTutorialEmaCompleted()).isFalse();
		assertThat(response.isTutorialGuideCompleted()).isFalse();
		assertThat(response.isTermsAgreed()).isFalse();
		verify(moAppCodeAuthMapper).selectValidOtpByOtp("123456", OTP_EXPIRY_MINUTES);
		verify(moAppCodeAuthMapper).markOtpUsed(10L);
	}

	@Test
	void login_completedOnboarding_returnsFlagsFromMoAppCode() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp("123456");

		MoAppCodeOtpLoginRow otpRow = new MoAppCodeOtpLoginRow();
		otpRow.setAppCodeOtpHistoryId(10L);
		otpRow.setCode("abc123xyz0");
		otpRow.setTutorialEmaCompletedAt(LocalDateTime.now());
		otpRow.setTutorialGuideCompletedAt(LocalDateTime.now());
		otpRow.setTermsAgreedAt(LocalDateTime.now());

		when(moAppCodeAuthMapper.selectValidOtpByOtp("123456", OTP_EXPIRY_MINUTES)).thenReturn(otpRow);
		when(moAppCodeAuthMapper.markOtpUsed(10L)).thenReturn(1);
		when(tokenProvider.generateToken(any(MobileAppPrincipal.class), eq(0L)))
				.thenReturn("access-token")
				.thenReturn("refresh-token");

		MobileLoginResponse response = authenticationService.login(request);

		assertThat(response.isTutorialEmaCompleted()).isTrue();
		assertThat(response.isTutorialGuideCompleted()).isTrue();
		assertThat(response.isTermsAgreed()).isTrue();
	}

	@Test
	void login_unknownOtp_throwsInvalidOtp() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp("999999");

		when(moAppCodeAuthMapper.selectValidOtpByOtp("999999", OTP_EXPIRY_MINUTES)).thenReturn(null);

		assertThatThrownBy(() -> authenticationService.login(request))
				.isInstanceOf(CommonException.class)
				.extracting("code")
				.isEqualTo(CommonExceptionCode.INVALID_OTP.getCode());

		verify(moAppCodeAuthMapper, never()).markOtpUsed(anyLong());
	}

	@Test
	void login_alreadyUsedOtp_throwsInvalidOtp() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp("123456");

		MoAppCodeOtpLoginRow otpRow = new MoAppCodeOtpLoginRow();
		otpRow.setAppCodeOtpHistoryId(10L);
		otpRow.setAppCodeId(1L);
		otpRow.setCustomerId(52736L);
		otpRow.setCode("abc123xyz0");

		when(moAppCodeAuthMapper.selectValidOtpByOtp("123456", OTP_EXPIRY_MINUTES)).thenReturn(otpRow);
		when(moAppCodeAuthMapper.markOtpUsed(10L)).thenReturn(0);

		assertThatThrownBy(() -> authenticationService.login(request))
				.isInstanceOf(CommonException.class)
				.extracting("code")
				.isEqualTo(CommonExceptionCode.INVALID_OTP.getCode());
	}

	@Test
	void mobileLoginRequest_otpOnly_passesValidation() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp("123456");

		Set<ConstraintViolation<MobileLoginRequest>> violations = validator.validate(request);

		assertThat(violations).isEmpty();
	}

	@Test
	void mobileLoginRequest_blankOtp_failsValidation() {
		MobileLoginRequest request = new MobileLoginRequest();
		request.setOtp(" ");

		Set<ConstraintViolation<MobileLoginRequest>> violations = validator.validate(request);

		assertThat(violations).isNotEmpty();
	}
}
