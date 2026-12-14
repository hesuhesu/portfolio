package com.hanahearing.sale.dto.model;

import static com.hanahearing.inventory.dto.InventoryStatusSaleEnum.INVENTORY_STATUS_SALE_SCHEMA;

import com.hanahearing.product.dto.ProductDetailData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 상세 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaleDetailItemData {

	@Schema(description = "개별 상품 ID")
	private Long saleDetailId;

	@Schema(description = "판매 ID")
	private Long saleId;

	@Schema(description = "상품 코드")
	private String productCode;

	@Schema(description = "제조사")
	private String manufacturer;

	@Schema(description = "상품 ID")
	private Long productId;

	@Schema(description = "상품 종류")
	private String productCategory;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "시리얼번호")
	private String serialNumber;

	@Schema(description = "재고 ID")
	private Long inventoryId;

	@Schema(description = "재고 상태 / 1. 입고 대기, 2. 입고 완료")
	private String inventoryStatusIncoming;

	@Schema(description = INVENTORY_STATUS_SALE_SCHEMA)
	private String inventoryStatusSale;

	@Schema(description = "재고 구분")
	private String inventoryType;

	@Schema(description = "방향")
	private String side;

	@Schema(description = "결제 금액")
	private String payAmount;

	@Schema(description = "보증일")
	private Integer warrantyPeriod;

	@Schema(description = "색상")
	private String color;

	@Schema(description = "상품 정보")
	private ProductDetailData productDetailData;

	@Schema(description = "product fullname")
	private String fullname;

	@Schema(description = "세금 유형 / 1.과세, 2.영세")
	private String taxType;

	@Schema(hidden = true)
	private Long experienceId;

	@Schema(description = "반품 D-Day (음수 = 만료)")
	private Integer returnDday;
}
