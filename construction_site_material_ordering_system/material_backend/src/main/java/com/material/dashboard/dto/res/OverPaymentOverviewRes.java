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
public class OverPaymentOverviewRes {
    @Schema(description = "품목 id")
    private Long materialId;
    @Schema(description = "어제 과지급 품목 개수")
    private Long yesterdayOverPaymentCount;
    @Schema(description = "이틀 전 과지급 품목 개수")
    private Long theDayBeforeYesterdayOverPaymentCount;
    @Schema(description = "어제 과지급 품목 금액")
    private Long yesterdayOverPaymentAmount;
    @Schema(description = "이틀 전 과지급 품목 금액")
    private Long theDayBeforeYesterdayOverPaymentAmount;
}
