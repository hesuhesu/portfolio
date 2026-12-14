package com.hanahearing.incoming.dto;


import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class OrderItemRes {

	@Schema(description = "재고 ID")
	private int inventoryId;

	@Schema(description = "주문 품목 ID")
	private int ordersItemId;

	@Schema(description = "상품 ID")
	private Integer productId;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "상품코드")
	private String productCode;

	@Schema(description = "카테고리명")
	private String categoryName;

	@Schema(description = "제조사명")
	private String manufacturerName;

	@Schema(description = "주문 수량")
	private Integer orderedQuantity;

	@Schema(description = "입고 수량")
	private Integer receivedQuantity;

	@Schema(description = "입고 대기 수량")
	private Integer pendingQuantity;

	@Schema(description = "방향")
	private String earSide;

}
