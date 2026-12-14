package com.healingsam.angeljournal.user.diary.log.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum DiaryLogFlagType {
    S("학생"), W("교직원"), ES("외부학생"), EP("기타외부인");

    private final String desc;
}
