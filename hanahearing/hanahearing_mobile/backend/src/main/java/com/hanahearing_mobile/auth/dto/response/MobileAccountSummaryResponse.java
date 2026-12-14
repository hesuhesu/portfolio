package com.hanahearing_mobile.auth.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 앱코드 기준 센터·고객 표시 정보 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MobileAccountSummaryResponse {

	private String code;
	private String customerName;
	private String centerName;
	private String franchiseTel;
	private boolean tutorialEmaCompleted;
	private boolean tutorialGuideCompleted;
	private boolean termsAgreed;
}
