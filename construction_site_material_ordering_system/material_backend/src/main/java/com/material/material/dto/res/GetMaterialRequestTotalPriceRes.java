package com.material.material.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMaterialRequestTotalPriceRes {
    @Schema(description = "요청자재 합계 금액")
    private Long totalPrice;
}
