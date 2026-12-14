package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum PartMasterColumnDataType {

    STRING("STRING"),
    NUMBER("NUMBER");

    private final String desc;
}
