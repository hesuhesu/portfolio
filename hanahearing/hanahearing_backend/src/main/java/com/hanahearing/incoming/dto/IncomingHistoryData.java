package com.hanahearing.incoming.dto;


import static com.hanahearing.inventory.dto.InventoryStatusSaleEnum.INVENTORY_STATUS_SALE_SCHEMA;

import com.hanahearing.inventory.dto.InventoryStatusSaleEnum;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class IncomingHistoryData {

	@Schema(description = "재고 고유 ID")
	private Integer inventoryId;

	@Schema(description = "시리얼 번호")
	private String serialNumber;

	@Schema(description = "재고 상태 / 1. 입고 대기, 2. 입고 완료")
	private String inventoryStatusIncoming;

	@Schema(description = INVENTORY_STATUS_SALE_SCHEMA)
	private String inventoryStatusSale;

	@Schema(description = "재고 상태명")
	public String getInventoryStatusName() {
		return switch (getInventoryStatusIncoming()) {
			case "1" -> "입고 대기";
			case "2" -> "입고 완료";
			default -> "";
		};
	}

	@Schema(description = "판매 여부")
	public String getOutState() {
		return InventoryStatusSaleEnum.getDescriptionSafe(getInventoryStatusSale());
	}

	@Schema(description = "입고 고유 ID")
	private Integer incomingId;

	@Schema(description = "입고 번호")
	private String incomingNo;

	@Schema(description = "입고 일자")
	private LocalDate incomingDate;

	@Schema(description = "상품 고유 ID")
	private Integer productId;

	@Schema(description = "주문 품목 ID")
	private Integer ordersItemId;

}
