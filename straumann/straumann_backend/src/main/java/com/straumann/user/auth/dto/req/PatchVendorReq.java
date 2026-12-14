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
public class PatchVendorReq {
    @Schema(description = "수정할 거래처 코드")
    private String code;
    @Schema(description = "대표자")
    private String representative;
    @Schema(description = "담당 직원 sgrp")
    private String managerId;
    @Schema(description = "연락처")
    private String contact;
    @Schema(description = "메일주소")
    private String uemail;
}
