package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 일별 차트 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerTaskDailyItemData {

	@Schema(description = "일자")
	private String date;

	@Schema(description = "예약 건수")
	private Long reserveCount;

	@Schema(description = "판매 건수")
	private Long saleCount;

	@Schema(description = "수리 건수")
	private Long repairCount;

	@Schema(description = "체험 건수")
	private Long experienceCount;
}
