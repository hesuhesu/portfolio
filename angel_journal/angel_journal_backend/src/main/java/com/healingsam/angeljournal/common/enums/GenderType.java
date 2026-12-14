package com.healingsam.angeljournal.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum GenderType {

    M("남", "male", "남성"), F("여", "female", "여성");

    private final String kor;
    private final String eng;
    private final String kor2;
}
