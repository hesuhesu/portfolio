package com.hanahearing_mobile.point.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Data;

/** 포인트 허브 요약 — 누적 회차·마일스톤 */
@Data
@Builder
public class GetPointSummaryResponse {

	private int totalCompletedRounds;
	private List<PointMilestoneResponse> milestones;
}
