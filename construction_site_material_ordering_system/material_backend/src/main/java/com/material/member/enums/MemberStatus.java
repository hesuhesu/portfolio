package com.material.member.enums;

public enum MemberStatus {
    WAITING("1"),
    APPROVED("2"),
    DENIED("3");

    private final String statusCode;

    MemberStatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
