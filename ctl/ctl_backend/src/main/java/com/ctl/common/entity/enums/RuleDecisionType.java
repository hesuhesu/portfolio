package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum RuleDecisionType {

    IN_RANGE("IN_RANGE"),
    OUT_OF_RANGE("OUT_OF_RANGE");

    private final String desc;
}
