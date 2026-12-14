package com.hanahearing_mobile.mycare.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;

/** journey_step 행 */
@Data
public class CareJourneyStepRow {

	private Long journeyStepId;
	private Integer stepNo;
	private LocalDate scheduledDate;
	private String stepMemo;
	private LocalDateTime startedAt;
	private LocalDateTime completedAt;
}
