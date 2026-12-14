package com.hanahearing.orders.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class FindOrdersItemByOrdersData {

	@Schema(description = "주문 상품 PK", example = "")
	private Long ordersItemId;

	@Schema(description = "주문 PK", example = "")
	private Long ordersId;

	@Schema(description = "상품 PK", example = "")
	private Long productId;

	@Schema(description = "상품코드", example = "")
	private String productCode;

	@Schema(description = "제조사 PK", example = "")
	private Integer manufacturerId;

	@Schema(description = "제조사명", example = "")
	private String manufacturerName;

	@Schema(description = "분류", example = "")
	private String CategoryName;

	@Schema(description = "종류", example = "")
	private String hearingAidTypeKor;

	@Schema(description = "상품명", example = "")
	private String productName;

	@Schema(description = "방향", example = "")
	private String earSide;

	@Schema(description = "구매 단가", example = "")
	private Long purchaseUnitPrice;

	@Schema(description = "주문 수량", example = "")
	private Integer quantity;

	@Schema(description = "총 구매 금액(원)", example = "")
	private Long purchaseTotalPrice;

	@Schema(description = "주문서 여부", example = "")
	private Boolean isPresentDocument;

	@Schema(description = "정렬(그룹)용 번호", example = "")
	private String sortingNumber;

	// 제조사 주문 상품 상태 필드
	@Schema(description = "접수 시간", example = "2024-01-01 10:00:00")
	private String processedAt;

	@Schema(description = "보류 시간", example = "2024-01-01 10:00:00")
	private String holdAt;

	@Schema(description = "취소 시간", example = "2024-01-01 10:00:00")
	private String canceledAt;

	@Schema(description = "취소 사유", example = "재고 부족으로 인한 취소")
	private String cancelReason;

	@Schema(description = "상태 처리 사용자 ID (본부 처리 시만 값 존재)", example = "101")
	private Integer userId;

	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;

	@Schema(description = "반품 D-Day (결제일 + 반품가능개월수 기준)")
	private Integer returnDday;
}
