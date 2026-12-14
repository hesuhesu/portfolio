package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.MarginItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상품 제조사/가맹점 별 마진율 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetMarginRes {

	@Schema(description = "데이터 목록")
	private List<MarginItemData> dataList;

	@Schema(description = "판매건수 합계")
	private Long totalSaleCount;

	@Schema(description = "원가 합계(원가 * 판매건수의 합계)")
	private Long totalOriginalPrice;

	@Schema(description = "판매액 합계")
	private Long totalSaleAmount;

	@Schema(description = "마진 합계")
	private Long totalMarginAmount;

	@Schema(description = "평균 마진율")
	private Double averageMarginRate;

	@Schema(description = "총 데이터 개수")
	private Long total;
}
