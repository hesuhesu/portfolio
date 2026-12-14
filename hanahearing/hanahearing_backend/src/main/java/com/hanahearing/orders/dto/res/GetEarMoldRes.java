package com.hanahearing.orders.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class GetEarMoldRes {


	@Schema(description = "주문 상품ID")
	private Long ordersItemId;

	@Schema(description = "주문 ID")
	private Long ordersId;

	@Schema(description = "상품 ID")
	private Integer productId;

	@Schema(description = "착용 귀 방향 (예: Lt / Rt) Au는 사라짐")
	private String earSide;

	@Schema(description = "수량")
	private Integer quantity;

	@Schema(description = "구매 단가")
	private Long purchaseUnitPrice;

	@Schema(description = "구매 총 가격")
	private Long purchaseTotalPrice;

	@Schema(description = "상품 이름")
	private String productName;

	@Schema(description = "제조사 ID")
	private Integer manufacturerId;

	@Schema(description = "카테고리 ID")
	private Integer categoryId;

	@Schema(description = "카테고리 노드 ID")
	private String hearingAidTypeKor;


	@Schema(description = "세금 타입" )
	private String taxType;

	@Schema(description = "플랫폼 이름" )
	private String platformName;
}
