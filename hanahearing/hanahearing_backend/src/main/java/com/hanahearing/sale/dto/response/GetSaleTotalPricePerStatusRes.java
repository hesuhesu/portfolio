package com.hanahearing.sale.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상태별 금액 합계 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetSaleTotalPricePerStatusRes {
    private String status;
    private Long totalPrice;
}
