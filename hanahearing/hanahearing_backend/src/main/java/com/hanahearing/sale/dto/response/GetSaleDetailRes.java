package com.hanahearing.sale.dto.response;

import com.hanahearing.sale.dto.model.SaleDetailData;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.model.SaleDetailPayData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 상세 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetSaleDetailRes {

	@Schema(hidden = true)
	private Long saleId;

	@Schema(description = "기본 정보")
	private SaleDetailData basicData;

	@Schema(description = "판매 목록")
	private List<SaleDetailItemData> itemDataList;

	@Schema(description = "총 결제 금액")
	private SaleDetailPayData payData;

	@Schema(description = "SALE=일반 판매, EXPERIENCE=체험을 판매 상세 DTO 형태로 조회")
	private String detailSource;

	@Schema(description = "체험 ID (detailSource=EXPERIENCE일 때만)")
	private Long experienceId;
}
