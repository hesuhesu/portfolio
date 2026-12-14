package com.healingsam.angeljournal.user.student.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum StudentExcelType {

    BASE_GRADE("학년별", "학년별"), BASE_ALL("전체", "전체"), CARE("요보호", "요보호"), SPECIAL("특수반", "특수반");

    private final String desc;
    private final String sheet;
}
