package com.material.company.enums;

public enum CompanyStatus {
    APPROVED("1"),
    WAITING("2"),
    DENIED("3");

    private final String statusCode;

    CompanyStatus(String statusCode) {
        this.statusCode = statusCode;
    }


    public String getStatusCode() {
        return statusCode;
    }
}
