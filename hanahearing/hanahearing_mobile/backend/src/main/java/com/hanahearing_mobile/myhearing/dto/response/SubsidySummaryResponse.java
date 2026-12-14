package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 내 보청기 탭 — 급여 현황 요약 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubsidySummaryResponse {

	private Integer activeClaimStep;
	private String statusLabel;
	private Long receivedAmount;
	private LocalDate reapplyEligibleDate;
	private Long reapplyDaysUntil;
}
