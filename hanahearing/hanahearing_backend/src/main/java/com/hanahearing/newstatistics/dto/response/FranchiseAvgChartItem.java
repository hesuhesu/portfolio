package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "가맹점별 평균 매출/순이익 차트 데이터")
public class FranchiseAvgChartItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "가맹점명", example = "강남점")
	private String centerName;

	@Schema(description = "평균 매출 (원 단위)", example = "150000000")
	private BigDecimal avgSales;

	@Schema(description = "평균 순이익 (원 단위)", example = "50000000")
	private BigDecimal avgNetProfit;
}
