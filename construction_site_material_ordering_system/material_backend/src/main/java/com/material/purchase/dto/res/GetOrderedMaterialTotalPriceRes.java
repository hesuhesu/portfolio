package com.material.purchase.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetOrderedMaterialTotalPriceRes {
    @Schema(description = "발주자재 합계 금액")
    private Long totalPrice;
}
