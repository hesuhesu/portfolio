package com.hanahearing.inventory.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 재고 이동 가드용 — 활성 판매/체험 연결 요약 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class InventoryActiveLinkData {

	/** 판매 | 체험 */
	private String linkType;

	private String customerName;

	/** 접수일시 (YYYY-MM-DD HH24:MI) */
	private String registeredAt;
}
