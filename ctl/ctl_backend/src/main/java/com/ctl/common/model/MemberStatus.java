package com.ctl.common.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.Objects;
@Getter
@RequiredArgsConstructor
public enum MemberStatus {
    ACTIVE("1"),
    IDLE("2"),
    LOCKED("3");

    private final String code;

    public static MemberStatus fromCode(String code) {
        for (MemberStatus status : values()) {
            if (Objects.equals(status.code, code)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unknown member status code: " + code);
    }
}
