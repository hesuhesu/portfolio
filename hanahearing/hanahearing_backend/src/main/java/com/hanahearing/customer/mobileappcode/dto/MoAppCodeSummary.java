package com.hanahearing.customer.mobileappcode.dto;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 고객 상세 등에서 노출하는 모바일 앱코드 요약 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MoAppCodeSummary {

	private Long appCodeId;
	private String code;
	private LocalDateTime termsAgreedAt;
	private LocalDateTime tutorialEmaCompletedAt;
	private LocalDateTime tutorialGuideCompletedAt;
	private LocalDateTime createdAt;
}
