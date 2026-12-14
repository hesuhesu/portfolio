package com.hanahearing.statistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상품 제조사/가맹점 별 마진율 조회 data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarginItemData {

	@Schema(description = "상품 ID")
	private Long productId;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "원가")
	private Long originalPrice;

	@Schema(description = "판매건수")
	private Long saleCount;

	@Schema(description = "판매액")
	private Long saleAmount;

	@Schema(description = "마진")
	private Long marginAmount;

	@Schema(description = "마진율")
	private Double marginRate;
}
