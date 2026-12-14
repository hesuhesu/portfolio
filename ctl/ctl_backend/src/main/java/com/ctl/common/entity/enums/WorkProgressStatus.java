package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum WorkProgressStatus {

    REQUEST("REQUEST"),
    WAITING("WAITING"),
    COMPLETE("COMPLETE"),
    AUTO("AUTO");

    private final String desc;
}
