package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 등록 현황 차트 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerRegisterStatItemData {

	@Schema(description = "센터 ID")
	private String franchiseId;

	@Schema(description = "센터명(가맹점 이름)")
	private String franchiseName;

	@Schema(description = "등록 건수")
	private Long amount;
}
