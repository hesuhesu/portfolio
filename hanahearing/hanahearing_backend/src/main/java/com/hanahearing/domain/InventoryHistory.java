package com.hanahearing.domain;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InventoryHistory {

	private Long inventoryHistoryId;
	private Long inventoryId;
	private String inventoryStatusIncoming;
	private String inventoryType;
	private LocalDate updatedAt;

	// 판매 상태 변경 추적 필드
	private Integer inventoryStatusSale;   // 현재 판매 상태
	private String changeReason;          // 변경 사유

	/** 재고 이동 출발 센터 (이동 이벤트 행) */
	private Integer fromFranchiseId;
	/** 재고 이동 도착 센터 (이동 이벤트 행) */
	private Integer toFranchiseId;
	/** 이동 원본 inventory_id */
	private Long fromInventoryId;

}
