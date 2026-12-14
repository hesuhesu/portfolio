package com.hanahearing.domain.enums;

public enum InsuranceType {
    ACCESSORY("insurance_accessory"),
    DEVICE("insurance_device");
    
    private final String value;
    
    InsuranceType(String value) {
        this.value = value;
    }
    
    public String getValue() {
        return value;
    }
}