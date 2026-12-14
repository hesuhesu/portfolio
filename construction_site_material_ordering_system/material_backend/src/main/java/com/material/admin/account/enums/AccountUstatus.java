package com.material.admin.account.enums;

public enum AccountUstatus {
    WAITING("1"),
    APPROVED("2"),
    DENIED("3");

    private final String statusCode;

    AccountUstatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
