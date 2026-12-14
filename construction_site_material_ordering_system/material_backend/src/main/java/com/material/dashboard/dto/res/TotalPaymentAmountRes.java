package com.material.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TotalPaymentAmountRes {
    @Schema(description = "이틀 전 지급 완료 금액")
    private Long theDayBeforeYesterdayTotalPaymentAmount;
    @Schema(description = "어제 지급 완료 금액")
    private Long yesterdayTotalPaymentAmount;
}
