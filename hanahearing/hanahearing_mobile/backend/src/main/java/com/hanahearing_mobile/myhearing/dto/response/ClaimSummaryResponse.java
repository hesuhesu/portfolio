package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 급여 현황 — 상단 요약 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClaimSummaryResponse {

	private Long saleId;
	private Long receivedAmount;
	/** 내구연한(지원한도) 만료일 — 판매일 + 5년 */
	private LocalDate supportLimitEndDate;
	private Long supportLimitDaysUntil;
	private LocalDate reapplyEligibleDate;
	private Long reapplyDaysUntil;
	private String policyNote;
}
