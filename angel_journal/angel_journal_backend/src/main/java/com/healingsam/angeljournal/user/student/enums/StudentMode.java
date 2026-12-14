package com.healingsam.angeljournal.user.student.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum StudentMode {
    CARE("요보호"), SPECIAL("특수");

    private final String desc;
}
