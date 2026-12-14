package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class OrdersItem {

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

	private String manufacturerName;

	@Schema(description = "카테고리 ID")
	private Integer categoryId;

	@Schema(description = "카테고리 노드 ID")
	private String hearingAidTypeKor;

	@Schema(description = "제품 별 발주 상세 상태")
	private String ordersState;

	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;

	@Schema(description = "삭제 일시")
	private LocalDateTime deletedAt;

	@Schema(description = "세금발행번호")
	private String mgtNum;

	@Schema(description = "정렬(그룹)용 번호", example = "")
	private String sortingNumber;

	private String orderCode;

	private Integer remainQty;

	@Schema(description = "세금 타입", hidden = true)
	private String taxType;

	@Schema(description = "플랫폼(브랜드) 이름", hidden = true)
	private String platformName;

	@Schema(description = "선결제 품목 ID (선결제 상품인 경우)", example = "null")
	private Long saleDetailId;

	@Schema(description = "체험 선결제 품목 ID (체험 선결제 상품인 경우)", example = "null")
	private Long experienceDetailId;

	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty = 0;

	public boolean isEarmold() {
		if (this.categoryId == 5) {
			return true;
		}

		// 모델 자체가 이어몰드인 경우 categoryid = 5 에서 걸려서 return 됨
		// 하지만 주문서가 이어몰드인 경우에는 넘어가도록 해당 코드는 주석으로 지움
        /*if (this.hearingAidTypeKor != null && this.hearingAidTypeKor.contains("이어몰드")) {
            return true;
        }*/

		return false;
	}
}
