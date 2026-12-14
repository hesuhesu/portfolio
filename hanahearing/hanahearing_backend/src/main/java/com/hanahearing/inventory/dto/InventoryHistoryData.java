package com.hanahearing.inventory.dto;

import static com.hanahearing.inventory.dto.InventoryStatusSaleEnum.INVENTORY_STATUS_SALE_SCHEMA;
import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 상태/구분 변경 이력 응답 데이터")
public class InventoryHistoryData {

	@Schema(description = "재고 이력 ID")
	private Long inventoryHistoryId;

	@Schema(description = "재고 ID")
	private Long inventoryId;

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

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	public String getInventoryTypeName() {
		return InventoryTypeEnum.getDescriptionSafe(inventoryType);
	}

	@Schema(description = "변경 일시")
	private String updatedAt;

	@Schema(description = "이동 출발 센터 ID")
	private Integer fromFranchiseId;

	@Schema(description = "이동 도착 센터 ID")
	private Integer toFranchiseId;

	@Schema(description = "이동 원본 inventory ID")
	private Long fromInventoryId;

	@Schema(description = "이동 출발 센터명")
	private String fromCenterName;

	@Schema(description = "이동 도착 센터명")
	private String toCenterName;
}
