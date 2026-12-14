package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum OcrColumnDataType {

    TEXT("TEXT"),
    DATE("DATE"),
    CODE("CODE"),
    PRICE("PRICE");

    private final String desc;
}
