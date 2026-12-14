package com.material.purchase.enums;

public enum PurchaseStatus {
    /**
     * 상태 (1:요청, 2:발주완료, 3:지급완료, 4:취소, 5반려)
     */
    REQUEST("1"),
    ORDERED("2"),
    PAYMENT("3"),
    CANCEL("4"),
    RETURNED("5")
    ;

    private final String statusCode;

    PurchaseStatus(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCode() {
        return statusCode;
    }
}
