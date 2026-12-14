package com.material.notification.enums;

import lombok.Getter;

@Getter
public enum ReadStatus {
    UNREAD(0),
    READ(1);


    private final Integer statusCode;
    ReadStatus(Integer statusCode) {
        this.statusCode = statusCode;
    }
}
