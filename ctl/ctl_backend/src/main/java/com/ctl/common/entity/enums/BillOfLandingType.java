package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum BillOfLandingType {

    AWB("AWB"),
    FEDEX("FedEx"),
    DHL_WPX("DHL/WPX");

    private final String desc;
}
