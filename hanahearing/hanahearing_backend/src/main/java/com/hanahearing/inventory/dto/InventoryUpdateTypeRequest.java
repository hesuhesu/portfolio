package com.hanahearing.inventory.dto;

import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 구분 수정 req")
public class InventoryUpdateTypeRequest {

	@Schema(description = "재고 ID")
	private Long inventoryId;

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	private String color;

	@Schema(description = "시리얼 넘버")
	private String serialNumber;

}
