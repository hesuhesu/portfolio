package com.hanahearing_mobile.ema.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum EmaCalendarStatus {

    C("C", "기록 완료"),
    P("P", "일부 완료"),
    U("U", "미기록");

    private final String code;
    private final String name;
}
