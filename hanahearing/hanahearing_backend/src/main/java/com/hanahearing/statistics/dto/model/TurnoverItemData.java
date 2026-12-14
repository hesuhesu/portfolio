package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 매출입 현황 목록 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TurnoverItemData {

	@Schema(description = "년-월 (예: 2024-03)", example = "2024-03")
	private String month;

	@Schema(description = "센터 ID")
	private String franchiseId;

	@Schema(description = "센터명 (가맹점 이름)")
	private String franchiseName;

	@Schema(description = "매출 금액")
	private Long saleAmount;

	@Schema(description = "매입 금액")
	private Long purchaseAmount;

	@Schema(description = "손익")
	private Long profitAmount;

	@Schema(description = "이익률")
	private Long profitRate;
}
