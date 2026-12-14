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
public class GetVendorSalesRes {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "거래처 명")
    private String name;
    @Schema(description = "총 주문 금액")
    private Long totalOrderPrice;
}
