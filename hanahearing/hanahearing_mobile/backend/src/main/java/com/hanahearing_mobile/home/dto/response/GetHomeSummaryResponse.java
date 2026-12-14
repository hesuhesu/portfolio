package com.hanahearing_mobile.home.dto.response;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 홈 대시보드 — 다음 예약·문서함 건수 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GetHomeSummaryResponse {

	private LocalDateTime nextReserveAt;
	private Long daysUntil;
	private String reservePurposeLabel;
	private Long documentCount;
}
