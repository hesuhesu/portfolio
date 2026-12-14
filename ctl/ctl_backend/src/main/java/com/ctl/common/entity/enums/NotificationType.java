package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum NotificationType {

    NEED_APPROVE("NEED_APPROVE"),
    VERIFY_ALARM("VERIFY_ALARM");

    private final String code;
}
