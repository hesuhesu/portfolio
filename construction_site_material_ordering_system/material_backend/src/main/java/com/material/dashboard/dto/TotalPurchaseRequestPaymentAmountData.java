package com.material.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TotalPurchaseRequestPaymentAmountData {
    private Long theDayBeforeYesterdayTotalPurchaseRequestPaymentAmount;
    private Long yesterdayTotalPurchaseRequestPaymentAmount;
}
