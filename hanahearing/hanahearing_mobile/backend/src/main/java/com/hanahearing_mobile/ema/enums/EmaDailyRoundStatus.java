package com.hanahearing_mobile.ema.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum EmaDailyRoundStatus {

    U("U", "미기록"),
    A("A", "중단"),
    C("C", "완료");

    private final String code;
    private final String name;
}
