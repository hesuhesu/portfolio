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
@Schema(description = "월별 비용 항목별 추이 차트 응답")
public class MonthlyCostTrendItem {

	@Schema(description = "입력연월(yyyy-MM)", example = "2026-04")
	private String baseAt;

	@Schema(description = "매출액", example = "15000000")
	private Long saleAmount;

	@Schema(description = "원가(매입액)", example = "9800000")
	private Long purchaseAmount;

	@Schema(description = "인건비 합계", example = "600000")
	private Long totalLabor;

	@Schema(description = "임차료", example = "300000")
	private Long rentExpense;

	@Schema(description = "운영비", example = "200000")
	private Long operatingExpense;

	@Schema(description = "차량비", example = "100000")
	private Long vehicleExpense;

	@Schema(description = "복리후생", example = "100000")
	private Long employeeBenefitsExpense;

	@Schema(description = "감가상각", example = "150000")
	private Long depreciationExpense;

	@Schema(description = "광고비 합계", example = "150000")
	private Long adExpense;

	@Schema(description = "기타", example = "500000")
	private Long etc;

	@Schema(description = "원가율(%)", example = "65.33")
	private BigDecimal purchaseRate;

	@Schema(description = "인건비율(%)", example = "4.00")
	private BigDecimal laborRate;

	@Schema(description = "임차료율(%)", example = "2.00")
	private BigDecimal rentRate;

	@Schema(description = "운영비율(%)", example = "1.33")
	private BigDecimal operatingRate;

	@Schema(description = "차량비율(%)", example = "0.67")
	private BigDecimal vehicleRate;

	@Schema(description = "복리후생비율(%)", example = "0.67")
	private BigDecimal welfareRate;

	@Schema(description = "감가상각비율(%)", example = "1.00")
	private BigDecimal depreciationRate;

	@Schema(description = "광고비율(%)", example = "1.00")
	private BigDecimal adRate;

	@Schema(description = "기타비율(%)", example = "3.33")
	private BigDecimal etcRate;
}
