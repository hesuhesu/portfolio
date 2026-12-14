package com.hanahearing_mobile.home.dto.response;

import java.time.LocalDate;
import lombok.Builder;
import lombok.Data;

/** 홈 보청기 아코디언 — 첫 보유 보청기 보증 만료 예정·급여 재신청 */
@Data
@Builder
public class GetHomeHearingAidSummaryResponse {

	/** 보증 만료 예정 — 보유중인 첫 번째 보청기의 구매일 + 보증개월수 */
	private String warrantyExpiringProductName;
	private Long warrantyExpiringDaysUntil;
	private LocalDate warrantyExpiringDate;

	private LocalDate benefitReapplyEligibleDate;
	private Long benefitReapplyDaysUntil;
}
