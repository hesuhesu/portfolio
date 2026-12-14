package com.healingsam.angeljournal.user.commcode.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CommcodeCategory {

    AS("병설구분"), BROWSER("브라우저"), COUNTRY("국가"), JB("직업"), REGION("지역"), SC("증상계통"), ST(
        "재고입력구분"), TR("처치코드"), WK("직원구분"), WT("직장구분");

    private final String desc;
}
