package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.TurnoverItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 매출입 현황 목록 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTurnoverRes {

	@Schema(description = "매출입 데이터 목록")
	private List<TurnoverItemData> dataList;

	@Schema(description = "총 매출")
	private Long totalSale;

	@Schema(description = "총 매입")
	private Long totalPurchase;

	@Schema(description = "총 손익")
	private Long totalProfit;

	@Schema(description = "평균 이익률")
	private Double averageProfitRate;

	@Schema(description = "총 개수")
	private Long total;
}
