package com.hanahearing.incentive.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class IncentiveListData {

	@Schema(description = "주문 id")
	private Long ordersId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "가맹점명")
	private String centerName;

	@Schema(description = "주문일")
	private LocalDate ordersAt;

	@Schema(description = "주문품목id")
	private Long ordersItemId;


	@Schema(description = "상품 id")
	private Integer productId;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "브랜드명")
	private String platformName;

	@Schema(description = "상품단가")
	private Long newFranchisePrice;

	@Schema(description = "구입단가")
	private Long purchaseUnitPrice;
	@Schema(description = "수량")
	private Integer quantity;

	@Schema(description = "구입총액")
	private Long purchaseTotalPrice;

	@Schema(description = "인센티브 금액")
	private Long incentiveAmount;


}
