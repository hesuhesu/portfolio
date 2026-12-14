package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "가맹점별 본사 수익 차트 데이터")
public class HqRevenueChartItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "가맹점명", example = "강남점")
	private String centerName;

	@Schema(description = "물류마진 (납품액 - 로열티 - 매입액)", example = "2100000")
	private Long logisticsMargin;

	@Schema(description = "로열티", example = "500000")
	private Long royalty;

	@Schema(description = "본사 영업이익 (납품액 - 매입액 = 물류마진 + 로열티)", example = "2600000")
	private Long hqOperatingProfit;

	@Schema(description = "가맹점 전체 매출", example = "27000000")
	private Long totalSales;
}
