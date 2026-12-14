package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.ProfitItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 손익 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetProfitRes {

	@Schema(description = "데이터 목록")
	private List<ProfitItemData> dataList;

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
