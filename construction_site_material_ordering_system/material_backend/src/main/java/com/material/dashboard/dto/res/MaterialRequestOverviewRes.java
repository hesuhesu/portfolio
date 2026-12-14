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
public class MaterialRequestOverviewRes {
    @Schema(description = "지급요청 건 수")
    private Long materialRequestCount;
    @Schema(description = "어제 기준 지급요청 건 수")
    private Long yesterdayMaterialRequestCount;
    @Schema(description = "구매요청 건 수")
    private Long purchaseRequestCount;
    @Schema(description = "어제 기준 구매요청 건 수")
    private Long yesterdayPurchaseRequestCount;
    @Schema(description = "반려 건 수")
    private Long returnedCount;
    @Schema(description = "어제 기준 반려 건 수")
    private Long yesterdayReturnedCount;
    @Schema(description = "지급완료 건 수")
    private Long paymentCount;
    @Schema(description = "어제 기준 지급완료 건 수")
    private Long yesterdayPaymentCount;
    @Schema(description = "발주완료 건 수")
    private Long orderedCount;
    @Schema(description = "어제 기준 발주 완료 건 수")
    private Long yesterdayOrderedCount;
    @Schema(description = "취소 건 수")
    private Long cancelCount;
    @Schema(description = "어제 기준 취소 건 수")
    private Long yesterdayCancelCount;
}
