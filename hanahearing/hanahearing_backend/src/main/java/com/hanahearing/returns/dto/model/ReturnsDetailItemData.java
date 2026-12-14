package com.hanahearing.returns.dto.model;

import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.product.dto.ProductDetailData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 상세 품목 Data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ReturnsDetailItemData {

	@Schema(description = "반품 품목 ID")
	private Long returnsItemId;

	@Schema(description = "재고 ID")
	private Long inventoryId;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "주문 품목 ID")
	private Long ordersItemId;

	@Schema(description = "주문 ID")
	private Long ordersId;

	@Schema(description = "주문 품목 단가")
	private Long ordersItemPurchaseUnitPrice;

	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;

	@Schema(description = "주문 정보")
	private GetOrdersData ordersData;

	@Schema(description = "상품 ID")
	private Long productId;

	@Schema(description = "상품 정보")
	private ProductDetailData productData;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "반품 D-Day (결제일+반품가능개월수 기준 잔여일, 만료 시 음수)")
	private Integer returnDday;

	@Schema(description = "주문 수량")
	private Integer quantity;
}
