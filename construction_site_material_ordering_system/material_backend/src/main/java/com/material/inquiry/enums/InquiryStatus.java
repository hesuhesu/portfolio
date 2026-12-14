package com.material.inquiry.enums;

public enum InquiryStatus {
    WAITING("1"),
    COMPLETE("2");


    private final String statusCode;

    InquiryStatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
