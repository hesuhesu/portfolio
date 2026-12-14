package com.hanahearing.common.utils;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SmsPlaceholder {
    CUSTOMER_NAME("{{고객명}}"),
    RESERVATION_DATE("{{예약일}}"),
    RESERVATION_CONTENT("{{예약내용}}");

    private final String trigger;
}
