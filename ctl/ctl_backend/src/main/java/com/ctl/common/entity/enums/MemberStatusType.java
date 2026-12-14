package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MemberStatusType {

    ACTIVE("활성"),
    IDLE("유휴"),
    LOCKED("잠김");

    private final String desc;
}
