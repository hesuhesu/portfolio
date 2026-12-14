package com.material.purchase.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ChangePurchaseMaterialReq {
    @NotNull
    @Schema(description = "자재 pk")
    private Long materialId;
}
