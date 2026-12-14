package com.hanahearing.sale.dto.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 판매 카드 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SaleCardData implements CustomerMiddleCardCommon {

	@Schema(hidden = true)
	private Long saleId;

	@Schema(description = "기본 정보")
	private SaleDetailData basicData;

	@Schema(description = "판매 목록")
	private List<SaleDetailItemData> itemDataList;

	@Schema(description = "결제 정보")
	private SaleDetailPayData payData;

	@Schema(description = "카드 타입")
	@JsonProperty("dataType")
	private final String dataType = "sale";

	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		// saleDate가 null이거나 비어있으면 createdDate 반환
		return basicData.getCreatedDate();
	}
}
