package com.hanahearing_mobile.mycare.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

/** 여정 스텝 — 모바일 케어 여정 카드용 */
@Data
@Builder
public class CareJourneyStepResponse {

	private Integer stepNo;
	private LocalDate scheduledDate;
	private String stepMemo;
	private LocalDateTime startedAt;
	private LocalDateTime completedAt;
}
