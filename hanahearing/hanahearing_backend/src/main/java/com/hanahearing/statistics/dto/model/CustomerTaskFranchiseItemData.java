package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 가맹점별 차트 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerTaskFranchiseItemData {

	@Schema(description = "센터 ID")
	private String franchiseId;

	@Schema(description = "센터명(가맹점 이름)")
	private String franchiseName;

	@Schema(description = "예약 건수")
	private Long reserveCount;

	@Schema(description = "판매 건수")
	private Long saleCount;

	@Schema(description = "수리 건수")
	private Long repairCount;

	@Schema(description = "체험 건수")
	private Long experienceCount;
}
