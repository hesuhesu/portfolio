package com.hanahearing.purchase.dto;

import lombok.Getter;

@Getter
public enum PurchaseTypeEnum {
	LABOR(1, "인건비"),
	RENT(2, "임대료"),
	OPERATING(3, "운영비"),
	EQUIPMENT(4, "기기 및 장비"),
	MARKETING(5, "마케팅 및 광고비"),
	COMMUNICATION(6, "통신비"),
	ETC(7, "기타"),
	TAX_INSURANCE(8, "세금 및 보험"),
	PRODUCT(9, "상품");

	private final int code;
	private final String description;

	PurchaseTypeEnum(int code, String description) {
		this.code = code;
		this.description = description;
	}

	public static String fromCode(int code) {
		for (PurchaseTypeEnum type : values()) {
        if (type.code == code) {
            return type.description;
        }
		}
		throw new IllegalArgumentException("Invalid PurchaseType code: " + code);
	}
}
