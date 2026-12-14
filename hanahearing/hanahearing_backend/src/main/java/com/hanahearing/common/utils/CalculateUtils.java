package com.hanahearing.common.utils;

public class CalculateUtils {
    // NOTE : 공급가액 계산 : 총액 ÷ 11 × 10
    public static long calculateSupplyAmount(long purchaseTotalPrice) {
        return (purchaseTotalPrice * 10) / 11;
    }

    // NOTE : 세액 계산 = 총액 - 공급가액
    public static long calculateTaxAmount(long purchaseTotalPrice) {
        return purchaseTotalPrice - calculateSupplyAmount(purchaseTotalPrice);
    }

}
