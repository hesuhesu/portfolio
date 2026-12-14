package com.hanahearing.domain.enums;

import com.fasterxml.jackson.annotation.JsonValue;

public enum PurchaseType {

    인건비(1, "인건비"),
    임대료(2, "임대료"),
    운영비(3, "운영비"),
    기기및장비(4, "기기 및 장비"),
    마케팅및광고비(5, "마케팅 및 광고비"),
    통신비(6, "통신비"),
    기타(7, "기타"),
    세금및보험(8, "세금 및 보험"),
    상품(9, "상품");

    private final int code;
    private final String label;

    PurchaseType(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public int getCode() {
        return code;
    }

    @JsonValue
    public String getLabel() {
        return label;
    }

    public static PurchaseType fromCode(int code) {
        for (PurchaseType type : values()) {
            if (type.code == code) return type;
        }
        throw new IllegalArgumentException("Invalid purchase type code: " + code);
    }
}