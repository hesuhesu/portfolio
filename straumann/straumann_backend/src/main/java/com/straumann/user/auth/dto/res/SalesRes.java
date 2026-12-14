package com.straumann.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SalesRes {
    @Schema(description = "sgrp코드")
    private String sgrpCode;
    @Schema(description = "이름")
    private String name;
}
