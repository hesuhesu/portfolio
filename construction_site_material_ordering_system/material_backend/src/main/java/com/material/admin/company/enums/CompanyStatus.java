package com.material.admin.company.enums;

import lombok.Getter;

@Getter
public enum CompanyStatus {
    ACTIVE("1"),
    INACTIVE("2");

    private final String statusCode;
    CompanyStatus(String statusCode) {
        this.statusCode = statusCode;
    }

}
