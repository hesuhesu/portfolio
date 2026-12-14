package com.healingsam.angeljournal.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum YND {
    Y('Y'), N('N'), D('D'),
    ;


    private final char charCode;
//    private final boolean booleanCode;
//    private final int intCode;
}
