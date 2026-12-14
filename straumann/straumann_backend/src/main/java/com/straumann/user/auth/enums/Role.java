package com.straumann.user.auth.enums;

import lombok.Getter;

@Getter
public enum Role {
    MANAGER("1"),
    SALES_USER("2"),
    VENDOR("3"),
    RSM("4"),
    CE("5");

    private final String roleCode;
    Role(String roleCode) {
        this.roleCode = roleCode;
    }
}
