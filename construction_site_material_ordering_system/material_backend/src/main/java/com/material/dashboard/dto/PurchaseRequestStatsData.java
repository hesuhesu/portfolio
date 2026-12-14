package com.material.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PurchaseRequestStatsData {
    private Long requestCount; // 요청 수는 지급요청 + 지급완료 + 발주완료 + 취소 + 반려 다 합친거 -> DB에서 전체 행의 개수(해당 현장을 만족하는)
    private Long yesterdayRequestCount;
    private Long orderedCount;
    private Long yesterdayOrderedCount;
    private Long paymentCount;
    private Long yesterdayPaymentCount;
    private Long cancelCount;
    private Long yesterdayCancelCount;
    private Long returnedCount;
    private Long yesterdayReturnedCount;
}
