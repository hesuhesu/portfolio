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
@Schema(description = "센터별 비용 구조 상세 차트 응답")
public class CenterDetailItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "센터명", example = "강남점")
	private String centerName;

	@Schema(description = "원가 비율(%)", example = "36.00")
	private BigDecimal costRate;

	@Schema(description = "운영비 비율(%)", example = "22.00")
	private BigDecimal operatingRate;

	@Schema(description = "인건비 비율(%)", example = "16.00")
	private BigDecimal laborRate;

	@Schema(description = "광고비 비율(%)", example = "13.00")
	private BigDecimal adRate;

	@Schema(description = "임차료 비율(%)", example = "8.00")
	private BigDecimal rentRate;

	@Schema(description = "기타 비율(%) - 차량비+복리후생+감가상각+기타", example = "5.00")
	private BigDecimal etcRate;
}
