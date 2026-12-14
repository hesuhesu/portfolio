package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "신규 통계 정보 조회 Item")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetNewStatisticsItem {

	@Schema(description = "신규 통계 정보 ID")
	private Long newStatisticsId;

	@Schema(description = "점포 ID(가맹점)")
	private Long franchiseId;

	@Schema(description = "점포(가맹점)명")
	private String franchiseName;

	@Schema(description = "연월")
	private String baseAt;

	@Schema(description = "매출액")
	private BigDecimal saleAmount;

	@Schema(description = "매입액")
	private BigDecimal purchaseAmount;

	@Schema(description = "순이익")
	private BigDecimal profitAmount;
}
