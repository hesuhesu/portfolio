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
@Schema(description = "가맹점별 본사 영업이익 데이터")
public class HqProfitItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "가맹점명", example = "강남점")
	private String franchiseName;

	@Schema(description = "본사 물류 납품액 (본사→가맹)", example = "8400000")
	private Long hqDeliveryAmount;

	@Schema(description = "매입액 (제조사→본사)", example = "6300000")
	private Long manufacturerPurchaseAmount;

	@Schema(description = "물류마진 (납품액 - 매입액)", example = "2100000")
	private Long logisticsMargin;

	@Schema(description = "마진율 (%)", example = "25.00")
	private BigDecimal marginRate;

	@Schema(description = "로열티", example = "600000")
	private Long royalty;

	@Schema(description = "로열티 적용 여부", example = "true")
	private Boolean royaltyAccept;

	@Schema(description = "본사 영업이익 (물류마진 + 로열티)", example = "2700000")
	private Long totalHqProfit;

	@Schema(description = "기여도 순위 (본사 영업이익 높은 순)", example = "1")
	private Integer contributionRank;
}
