package com.material.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TotalMaterialRequestPaymentAmountData {
    private Long theDayBeforeYesterdayTotalMaterialRequestPaymentAmount;
    private Long yesterdayTotalMaterialRequestPaymentAmount;
}