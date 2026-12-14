package com.hanahearing_mobile.mycare.dto;

import java.time.LocalDateTime;
import lombok.Data;

/** service_journey 헤더 행 */
@Data
public class CareJourneyRow {

	private Long serviceJourneyId;
	private Long customerId;
	private Integer currentStepNo;
	private LocalDateTime completedAt;
}
