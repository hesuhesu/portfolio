package com.straumann.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SelectSalesReq {
    @Schema(description = "선택한 sgrp_code")
    private String sgrp;
}
