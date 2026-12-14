package com.material.site.enums;

public enum SiteStatus {
    ACTIVE("1"),
    INACTIVE("2");

    private final String statusCode;

    SiteStatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
