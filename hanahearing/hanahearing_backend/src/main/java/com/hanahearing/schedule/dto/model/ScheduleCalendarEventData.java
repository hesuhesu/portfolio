package com.hanahearing.schedule.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "일정 좌측 캘린더 이벤트 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScheduleCalendarEventData {

	@Schema(description = "일자")
	private String date;

	@Schema(description = "상담 건수")
	private Long consultationCount;

	@Schema(description = "전화 건수")
	private Long callCount;

	@Schema(description = "예약 건수")
	private Long reserveCount;

	@Schema(description = "판매 건수")
	private Long saleCount;

	@Schema(description = "수리 건수")
	private Long repairCount;
}
