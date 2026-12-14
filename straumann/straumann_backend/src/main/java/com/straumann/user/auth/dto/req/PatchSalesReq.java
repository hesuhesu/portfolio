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
public class PatchSalesReq {
    @Schema(description = "sgrp code")
    private String sgrp;
    @Schema(description = "수정할 이름")
    private String name;
}
