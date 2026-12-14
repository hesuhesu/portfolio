package com.material.notification.enums;

public enum RequestType {
    MATERIAL_REQUEST("1"),
    PURCHASE_REQUEST("2");


    private final String type;
    RequestType(String type) {
        this.type = type;
    }

    public String getType() {
        return type;
    }
}
