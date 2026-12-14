package com.hanahearing.domain.enums;

public enum Role {
    HQ("HQ"),
    STORE("STORE"),
    EMPLOYEE("EMPLOYEE");

    private final String label;

    Role(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }
}