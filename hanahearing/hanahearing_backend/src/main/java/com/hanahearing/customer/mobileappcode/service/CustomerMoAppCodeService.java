package com.hanahearing.customer.mobileappcode.service;

import com.hanahearing.common.AuthCodeManager;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.mobileappcode.dto.MoAppCodeSummary;
import com.hanahearing.customer.mobileappcode.dto.response.IssueMoAppCodeResponse;
import com.hanahearing.customer.mobileappcode.dto.response.IssueMoAppOtpResponse;
import com.hanahearing.customer.mobileappcode.mapper.MoAppCodeMapper;
import com.hanahearing.customer.service.servicejourney.reconcile.HanacareAppUsageAutoCheckService;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 모바일 앱코드·OTP 발급 (직원용) */
@Service
@RequiredArgsConstructor
public class CustomerMoAppCodeService {

	private static final String APP_CODE_CHARS =
			"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	private static final int APP_CODE_LENGTH = 10;
	private static final int MAX_CODE_GENERATION_RETRIES = 5;

	private final MoAppCodeMapper moAppCodeMapper;
	private final CustomerMapper customerMapper;
	private final HanacareAppUsageAutoCheckService hanacareAppUsageAutoCheckService;

	@Value("${mobile.otp.expiry-minutes:3}")
	private int otpExpiryMinutes;

	/** 고객 앱코드 발급 — 이미 있으면 기존 code 반환 */
	@Transactional
	public IssueMoAppCodeResponse issueAppCode(Long customerId) {
		ensureCustomerExists(customerId);

		MoAppCodeSummary existing = moAppCodeMapper.selectMoAppCodeByCustomerId(customerId);
		if (existing != null) {
			return IssueMoAppCodeResponse.builder()
					.appCodeId(existing.getAppCodeId())
					.customerId(customerId)
					.code(existing.getCode())
					.build();
		}

		String code = generateUniqueAppCode();
		moAppCodeMapper.insertMoAppCode(customerId, code);

		MoAppCodeSummary created = moAppCodeMapper.selectMoAppCodeByCustomerId(customerId);
		if (created == null) {
			throw new CommonException(ExceptionCode.MO_APP_CODE_ISSUE_FAILED);
		}

		// 신규 발급분만 — 스텝8 인증이 이미 체크돼 있으면 「하나케어 앱 사용 기록」 자동 발동
		hanacareAppUsageAutoCheckService.onAppCodeIssued(customerId);

		return IssueMoAppCodeResponse.builder()
				.appCodeId(created.getAppCodeId())
				.customerId(customerId)
				.code(created.getCode())
				.build();
	}

	/** 앱코드에 대한 OTP 발급 — 직원이 구두 전달 */
	@Transactional
	public IssueMoAppOtpResponse issueOtp(Long customerId, User issueUser) {
		ensureCustomerExists(customerId);

		MoAppCodeSummary appCode = moAppCodeMapper.selectMoAppCodeByCustomerId(customerId);
		if (appCode == null) {
			throw new CommonException(ExceptionCode.MO_APP_CODE_NOT_FOUND);
		}

		String otp = AuthCodeManager.generateRandomCode();
		moAppCodeMapper.insertMoAppCodeOtpHistory(
				appCode.getAppCodeId(),
				issueUser.getUserId(),
				otp);

		LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(otpExpiryMinutes);
		return IssueMoAppOtpResponse.builder()
				.otp(otp)
				.expiresAt(expiresAt)
				.build();
	}

	public MoAppCodeSummary findByCustomerId(Long customerId) {
		return moAppCodeMapper.selectMoAppCodeByCustomerId(customerId);
	}

	private void ensureCustomerExists(Long customerId) {
		Customer customer = customerMapper.selectCustomerById(customerId);
		if (customer == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
	}

	private String generateUniqueAppCode() {
		SecureRandom random = new SecureRandom();
		for (int attempt = 0; attempt < MAX_CODE_GENERATION_RETRIES; attempt++) {
			StringBuilder code = new StringBuilder(APP_CODE_LENGTH);
			for (int i = 0; i < APP_CODE_LENGTH; i++) {
				code.append(APP_CODE_CHARS.charAt(random.nextInt(APP_CODE_CHARS.length())));
			}
			String candidate = code.toString();
			if (moAppCodeMapper.selectMoAppCodeByCode(candidate) == null) {
				return candidate;
			}
		}
		throw new CommonException(ExceptionCode.MO_APP_CODE_ISSUE_FAILED);
	}
}
