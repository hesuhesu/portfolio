package com.material.material.enums;

public enum MaterialRequestStatus{
    /**
     * 상태 (1:요청, 2:지급완료, 3:부분지급, 4:취소, 5반려)
     */
    REQUEST("1"),
    PAYMENT("2"),
    PARTIAL_PAYMENT("3"),
    CANCEL("4"),
    RETURNED("5")
    ;

    private final String statusCode;

    MaterialRequestStatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
