package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MaterialRequestPaymentCompleteReq {
    @NotNull
    @Schema(description = "지급 수량")
    private Long paymentQuantity;
    @Schema(description = "코멘트")
    private String comment;
}
