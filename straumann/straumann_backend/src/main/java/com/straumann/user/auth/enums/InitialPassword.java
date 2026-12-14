package com.straumann.user.auth.enums;

import lombok.Getter;

@Getter
public enum InitialPassword {
    SALES("straumann");

    private final String password;
    InitialPassword(String password) {
        this.password = password;
    }
}
