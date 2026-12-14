package com.healingsam.angeljournal.user.student.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum StudentTarget {
    CARE("요보호"), SPECIAL("특수"), CAUTION("주의사항"), HEALTH_MEMO("건강상태");

    private final String desc;
}
