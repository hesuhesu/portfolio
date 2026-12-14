package com.hanahearing_mobile.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MobileLoginResponse {

	private String code;
	private String accessToken;
	private String refreshToken;
	/** mo_app_code.tutorial_ema_completed_at 존재 여부 */
	private boolean tutorialEmaCompleted;
	/** mo_app_code.tutorial_guide_completed_at 존재 여부 */
	private boolean tutorialGuideCompleted;
	/** mo_app_code.terms_agreed_at 존재 여부 */
	private boolean termsAgreed;
}
