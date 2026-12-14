package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 급여 신청 타임라인 카드 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClaimTimelineStepResponse {

	private int step;
	private LocalDate date;
	/** pending | active | done */
	private String status;
	private String title;
	private String subtitle;
}
