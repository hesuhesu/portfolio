package com.healingsam.angeljournal.user.external.person.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ExternalType {
    ES("외부학생"), EP("기타외부인");

    private final String desc;
}
