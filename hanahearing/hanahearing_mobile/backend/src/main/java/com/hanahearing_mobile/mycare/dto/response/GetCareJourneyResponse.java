package com.hanahearing_mobile.mycare.dto.response;

import java.time.LocalDateTime;
import java.util.List;
import lombok.Builder;
import lombok.Data;

/** GET /api/mycare/journey — PC ServiceJourneyGetResponse.journey와 동일 필드 서브셋 */
@Data
@Builder
public class GetCareJourneyResponse {

	private Long serviceJourneyId;
	private Integer currentStepNo;
	private LocalDateTime completedAt;
	private List<CareJourneyStepResponse> steps;
}
