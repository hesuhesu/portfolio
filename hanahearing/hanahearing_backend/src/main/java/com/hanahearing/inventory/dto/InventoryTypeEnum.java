package com.hanahearing.inventory.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum InventoryTypeEnum {

	NORMAL("1", "일반"),
	EXPERIENCE("2", "체험용"),
	CONSULTING("3", "상담용"),
	RENTAL("4", "대여용"),
	UNKNOWN("", "");

	@JsonValue
	private final String code;
	private final String description;

	@JsonCreator
	public static InventoryTypeEnum fromCode(String code) {
		for (InventoryTypeEnum status : values()) {
			if (status.code.equals(code)) {
				return status;
			}
		}

		return UNKNOWN;
	}

	public static String getDescriptionSafe(String status) {
		return status != null ? fromCode(status).getDescription() : "";
	}

	public static final String INVENTORY_TYPE_SCHEMA = "재고 구분 / 1 - 일반 ,  2 - 체험용, 3 - 상담용, 4 - 대여용";
}
