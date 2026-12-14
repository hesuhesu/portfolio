package com.hanahearing.inventory.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 재고 이동 결과 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 이동 응답")
public class InventoryTransferResponse {

	@Schema(description = "이동 건별 원본·신규 inventoryId")
	private List<InventoryTransferItemResult> items;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	public static class InventoryTransferItemResult {
		@Schema(description = "원본 재고 ID (이동 완료 status=8)")
		private Long fromInventoryId;

		@Schema(description = "목적 센터에 생성된 재고 ID")
		private Long toInventoryId;

		@Schema(description = "출발 센터")
		private Integer fromFranchiseId;

		@Schema(description = "도착 센터")
		private Integer toFranchiseId;
	}
}
