package com.hanahearing_mobile.myhearing.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 서류 체크리스트 진행률 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClaimChecklistSummaryResponse {

	private int readyCount;
	private int totalCount;
	private int progressPercent;
}
