package com.hanahearing_mobile.myhearing.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 급여 현황(/claim) 페이지 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GetMyHearingClaimResponse {

	private boolean hasSubsidyTarget;
	private ClaimSummaryResponse summary;
	private List<ClaimTimelineStepResponse> timeline;
	private ClaimChecklistSummaryResponse checklistSummary;
	private List<ClaimChecklistItemResponse> checklist;
}
