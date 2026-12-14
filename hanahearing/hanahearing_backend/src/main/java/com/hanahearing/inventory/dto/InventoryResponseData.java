package com.hanahearing.inventory.dto;

import static com.hanahearing.inventory.dto.InventoryStatusSaleEnum.INVENTORY_STATUS_SALE_SCHEMA;
import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 조회 응답 데이터")
public class InventoryResponseData {

	@Schema(description = "재고 ID")
	private Long inventoryId;
	@Schema(description = "상품 ID")
	private Long productId;
	@Schema(description = "상품 카테고리 ID (1=보청기)")
	private Long productCategoryId;
	@Schema(description = "입고 날짜")
	private LocalDate incomingDate;
	@Schema(description = "제조사명")
	private String manufacturerName;
	@Schema(description = "상품명")
	private String productName;
	@Schema(description = "보청기Type")
	private String hearingAidType;
	@Schema(description = "보청기TypeName")
	private String hearingAidTypeName;
	@Schema(description = "배터리")
	private String battery;
	private String hearingAidBattery;
	@Schema(description = "색상")
	private String color;
	@Schema(description = "재고 비고")
	private String inventoryRemark;
	private Long inventoryOrdersItemId;

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	public String getInventoryTypeName() {
		return InventoryTypeEnum.getDescriptionSafe(inventoryType);
	}

	@Schema(description = "재고 입고 상태 / 1. 입고 대기, 2. 입고 완료")
	private String inventoryStatusIncoming;

	public String getInventoryStatusIncomingName() {
		return switch (getInventoryStatusIncoming()) {
			case "1" -> "입고 대기";
			case "2" -> "입고 완료";
			default -> "";
		};
	}

	@Schema(description = INVENTORY_STATUS_SALE_SCHEMA)
	private String inventoryStatusSale;

	public String getInventoryStatusSaleName() {
		return InventoryStatusSaleEnum.getDescriptionSafe(inventoryStatusSale);
	}

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;
	@Schema(description = "기한")
	private LocalDate dueTo;
	@Schema(description = "반품 D-Day (결제일+반품가능개월수 기준 잔여일, 만료 시 음수)")
	private Integer returnDday;
	@Schema(description = "방향")
	private String side;

	@Schema(description = "H본부가)")
	private Long hqPrice;
	@Schema(description = "G지점가")
	private Long franchisePrice;
	@Schema(description = "S지점가")
	private Long newFranchisePrice;
	@Schema(description = "SP1지점가")
	private Long specialPrice1;
	@Schema(description = "SP2지점가")
	private Long specialPrice2;
	@Schema(description = "PH지점가")
	private Long phPrice;
	@Schema(description = "프로모션가")
	private Long promotionPrice;
	@Schema(description = "보증 기간")
	private Integer warrantyPeriod;
	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;

	@Schema(description = "고객명")
	private String serialNumber;
	@Schema(description = "Z - 영세\nT - 과세")
	private String taxType;
}
