package com.hanahearing_mobile.auth.dto;

import java.time.LocalDateTime;
import lombok.Data;

/** OTP 로그인 검증용 — otp_history + mo_app_code JOIN 결과 */
@Data
public class MoAppCodeOtpLoginRow {

	private Long appCodeOtpHistoryId;
	private Long appCodeId;
	private String otp;
	private Long customerId;
	private String code;
	private LocalDateTime tutorialEmaCompletedAt;
	private LocalDateTime tutorialGuideCompletedAt;
	private LocalDateTime termsAgreedAt;
}
