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
@Schema(description = "센터별 비용 구조 비교 항목")
public class CenterCompareItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "센터명", example = "강남점")
	private String centerName;

	@Schema(description = "평균 원가율(%)", example = "65.33")
	private BigDecimal avgPurchaseRate;

	@Schema(description = "평균 광고비율(%)", example = "8.50")
	private BigDecimal avgAdRate;
}
