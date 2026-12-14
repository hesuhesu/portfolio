package com.healingsam.angeljournal.user.statistics.wait.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * 대기 진행상태 Enum
 */
public enum WaitStatus {
    WAITING("대기 중"),
    PROCESSING("진료 중"),
    COMPLETED("완료");

    private final String label;

    WaitStatus(String label) {
        this.label = label;
    }

    @JsonValue
    public String getLabel() {
        return label;
    }

    public static WaitStatus fromName(String name) {
        try {
            return WaitStatus.valueOf(name.toUpperCase());
        } catch (IllegalArgumentException e) {
            return WAITING;  // 기본값
        }
    }
}
