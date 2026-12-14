package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.TurnoverDetailItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "가맹점 별 매출입 현황 월별 상세 내역 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTurnoverDetailRes {

	@Schema(description = "매출입 데이터 목록")
	private List<TurnoverDetailItemData> dataList;

	@Schema(description = "총 개수")
	private Long total;

	@Schema(description = "매입 합계")
	private Long totalPurchaseAmount;

	@Schema(description = "매출 합계")
	private Long totalSaleAmount;
}
