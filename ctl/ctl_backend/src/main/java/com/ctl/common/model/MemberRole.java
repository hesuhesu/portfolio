package com.ctl.common.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.Objects;

@Getter
@RequiredArgsConstructor
public enum MemberRole {

    USER("1"),
    ADMIN("2");

    private final String code;

    public static MemberRole fromCode(String code) {
        for (MemberRole role : values()) {
            if (Objects.equals(role.code, code)) {
                return role;
            }
        }
        throw new IllegalArgumentException("Unknown member role code: " + code);
    }
}
