package com.healingsam.angeljournal.owner.adminsettings.treatment.enums;

import lombok.Getter;

/**
 * 처치 분류 타입 (기본처치, 의약품, 의약외품)
 */
@Getter
public enum TreatmentCategoryType {
    ALL("전체"),
    DRUG("의약품"),
    QUASI("의약외품");

    private final String displayName;

    TreatmentCategoryType(String displayName) {
        this.displayName = displayName;
    }
}
