package com.healingsam.angeljournal.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum YN {
    Y('Y'), N('N'),
    ;


    private final char charCode;
//    private final boolean booleanCode;
//    private final int intCode;
}
