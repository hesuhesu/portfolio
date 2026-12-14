package com.hanahearing_mobile.point.dto.response;

import lombok.Builder;
import lombok.Data;

/** 누적 기록 마일스톤 진행 */
@Data
@Builder
public class PointMilestoneResponse {

	private int targetRounds;
	private long bonusPoints;
	private int remainingRounds;
}
