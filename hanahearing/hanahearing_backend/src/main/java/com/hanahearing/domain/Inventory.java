package com.hanahearing.domain;


import static com.hanahearing.inventory.dto.InventoryStatusSaleEnum.INVENTORY_STATUS_SALE_SCHEMA;
import static com.hanahearing.inventory.dto.InventoryTypeEnum.INVENTORY_TYPE_SCHEMA;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inventory {

	@Schema(description = "재고ID")
	private Integer inventoryId;

	@Schema(description = "입고ID")
	private Integer incomingId;

	@Schema(description = "가맹점ID")
	private Integer franchiseId;

	@Schema(description = "재고 입고 상태 / 1. 입고 대기, 2. 입고 완료")
	private String inventoryStatusIncoming;

	@Schema(description = INVENTORY_STATUS_SALE_SCHEMA)
	private Integer inventoryStatusSale;

	@Schema(description = INVENTORY_TYPE_SCHEMA)
	private String inventoryType;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "시리얼 번호")
	private String serialNumber;

	@Schema(description = "방향")
	private String earSide;

	@Schema(description = "색상")
	private String color;

	@Schema(description = "제품ID")
	private Integer productId;

	@Schema(description = "발주품목ID")
	private Long ordersItemId;

	@Schema(description = "품목명", hidden = true)
	private String productName;
	@Schema(description = "상품코드", hidden = true)
	private String productCode;
	@Schema(description = "제조사명", hidden = true)
	private String manufacturerName;
	@Schema(description = "분류명", hidden = true)
	private String categoryName;
	@Schema(description = "센터명", hidden = true)
	private String centerName;

	public Inventory(Integer franchiseId, String earSide, Integer productId, Long ordersItemId) {
		this.franchiseId = franchiseId;
		this.inventoryStatusIncoming = "1";
		this.inventoryStatusSale = 1;
		this.inventoryType = "1";
		this.remarks = "";
		this.serialNumber = "";
		this.earSide = earSide;
		this.productId = productId;
		this.color = "";
		this.ordersItemId = ordersItemId;
	}

}
