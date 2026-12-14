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
public class YearlyMaterialOverviewRes {
    @Schema(description = "해당 년도")
    private int targetYear;
    @Schema(description = "해당 월")
    private int targetMonth;
    @Schema(description = "지급 완료 금액 합")
    private Long totalPaymentAmount;
    @Schema(description = "요청 건수")
    private Long totalRequestCount;
}
