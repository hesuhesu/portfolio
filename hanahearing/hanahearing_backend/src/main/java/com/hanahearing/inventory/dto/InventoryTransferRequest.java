package com.hanahearing.inventory.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 재고 이동 요청 — 선택 재고를 목적 센터로 복사 이동 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 이동 요청")
public class InventoryTransferRequest {

	@NotEmpty
	@Schema(description = "이동할 재고 ID 목록")
	private List<Long> inventoryIds;

	@NotNull
	@Schema(description = "이동 목적지 센터(franchiseId)")
	private Integer toFranchiseId;
}
