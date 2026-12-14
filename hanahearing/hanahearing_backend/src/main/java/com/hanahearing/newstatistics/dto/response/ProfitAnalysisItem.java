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
@Schema(description = "손익분석 차트 응답 항목")
public class ProfitAnalysisItem {

	@Schema(description = "기간", example = "2026-01")
	private String period;

	@Schema(description = "총매출액", example = "100000000")
	private Long totalSales;

	@Schema(description = "총비용", example = "80000000")
	private Long totalCost;

	@Schema(description = "총순이익", example = "20000000")
	private Long netProfit;

	@Schema(description = "이익률(%)", example = "20.0")
	private BigDecimal profitRate;

	@Schema(description = "매출총이익", example = "50000000")
	private Long grossProfit;

	@Schema(description = "판관비", example = "30000000")
	private Long sgaExpense;
}
