package com.hanahearing.sale.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 환불 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RefundSaleItemData {

	@Schema(description = "재고 ID (선결제 품목의 경우 null 가능)")
	private Long inventoryId;

	@Schema(description = "재고 재등록 여부, 1-재등록 / 2-공장 반품 (선결제 품목의 경우 null 가능)")
	private Long refundType;

	@Schema(description = "비고")
	private String remark;
}
