package com.hanahearing.sale.dto.response;

import com.hanahearing.sale.dto.model.SaleListItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 목록 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetSaleListRes {

	@Schema(description = "판매 데이터")
	private List<SaleListItemData> datas;

	@Schema(description = "총 개수")
	private Long total;

	@Schema(description = "총 판매 금액")
	private Long totalPrice;
}
