package com.healingsam.angeljournal.user.bang1004.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ItemType {
    ALL("전체"), DRUG("의약품"), QUASI("의약외품");

    private final String desc;
}
