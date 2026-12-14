package com.hanahearing.inventory.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum InventoryStatusSaleEnum {

	SALES_AVAILABLE("1", "판매 가능"),
	SALES_PENDING("2", "판매 대기"),
	SOLD_OUT("3", "판매 완료"),
	RETURN_PENDING("4", "반품 대기"),
	RETURNED("5", "반품 완료"),
	EXPERIENCE_PENDING("6", "체험 대기"),
	IN_EXPERIENCE("7", "체험 중"),
	/** 타센터 이동 완료 — 원본 행 비가용(목록·판매선택·반품 대상 제외) */
	TRANSFERRED("8", "이동 완료"),
	UNKNOWN("", "");

	@JsonValue
	private final String code;
	private final String description;

	@JsonCreator
	public static InventoryStatusSaleEnum fromCode(String code) {
		for (InventoryStatusSaleEnum status : values()) {
			if (status.code.equals(code)) {
				return status;
			}
		}

		return UNKNOWN;
	}

	public static String getDescriptionSafe(String status) {
		return status != null ? fromCode(status).getDescription() : "";
	}

	public static final String INVENTORY_STATUS_SALE_SCHEMA =
			"1. 판매 가능, 2. 판매 대기, 3. 판매 완료, 4. 반품 대기, 5. 반품 완료, 6. 체험 대기, 7"
					+ ". 체험 중, 8. 이동 완료";
}
