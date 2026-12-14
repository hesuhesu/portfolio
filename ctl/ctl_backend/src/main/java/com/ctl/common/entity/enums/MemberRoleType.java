package com.ctl.common.entity.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MemberRoleType {

    USER("사용자"),
    ADMIN("통합관리자");

    private final String desc;
}
