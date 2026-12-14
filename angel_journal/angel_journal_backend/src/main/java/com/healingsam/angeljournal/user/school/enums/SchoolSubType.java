package com.healingsam.angeljournal.user.school.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SchoolSubType {
    K("유치원"), E("초등학교"), M("중학교"), H("고등학교"), C("사업장"), S("특수학교"), I("국제학교");

    private final String description;
}
