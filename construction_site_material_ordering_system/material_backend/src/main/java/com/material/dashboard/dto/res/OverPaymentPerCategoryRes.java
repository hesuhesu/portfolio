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
public class OverPaymentPerCategoryRes {
    @Schema(description = "카테고리1")
    private String category1;
    @Schema(description = "어제 일자 까지의 누적지급")
    private Long totalPaymentCount;
    @Schema(description = "누적 초기수량")
    private Long totalInitialQty;
}
