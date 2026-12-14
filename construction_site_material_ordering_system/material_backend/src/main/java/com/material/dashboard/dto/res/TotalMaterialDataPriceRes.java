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
public class TotalMaterialDataPriceRes {
    @Schema(description = "어제 자재 금액 합계")
    private Long yesterdayMaterialDataPrice;
    @Schema(description = "이틀 전 자재 금액 합계")
    private Long theDayBeforeYesterdayMaterialDataPrice;
}
