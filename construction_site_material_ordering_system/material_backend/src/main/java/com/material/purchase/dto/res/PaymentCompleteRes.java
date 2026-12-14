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
public class PaymentCompleteRes {
    @Schema(description = "지급 수량과 요청 수량과의 차이")
    private Long difference;
}
