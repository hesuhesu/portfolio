package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ProgressDegree {

    D0("D0"),
    D1("D1"),
    D2("D2"),
    D3("D3");

    private final String desc;
}
