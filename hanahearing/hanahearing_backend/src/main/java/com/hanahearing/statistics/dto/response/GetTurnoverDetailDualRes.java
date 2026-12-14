package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.TurnoverDetailItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기) res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTurnoverDetailDualRes {

	@Schema(description = "매출입 데이터 매입 목록")
	private List<TurnoverDetailItemData> dataPurchaseList;

	@Schema(description = "매입 총 개수")
	private Long totalPurchase;

	@Schema(description = "매입 합계")
	private Long totalPurchaseAmount;

	@Schema(description = "매출입 데이터 매출 목록")
	private List<TurnoverDetailItemData> dataSaleList;

	@Schema(description = "매출 총 개수")
	private Long totalSale;

	@Schema(description = "매출 합계")
	private Long totalSaleAmount;
}
