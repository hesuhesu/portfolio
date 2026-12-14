package com.straumann.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetManyOrderMaterial {
    @Schema(description = "제품명")
    private String description;
    @Schema(description = "단가")
    private Long netPrice;
    @Schema(description = "총 주문 수량")
    private Long totalOrderQuantity;
}
