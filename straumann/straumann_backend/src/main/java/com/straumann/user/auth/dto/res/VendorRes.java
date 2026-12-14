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
public class VendorRes {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "거래처 명")
    private String name;
    @Schema(description = "대표자")
    private String representative;
    @Schema(description = "담당자 이름")
    private String personInChargeName;
    @Schema(description = "이메일")
    private String uemail;
    @Schema(description = "담당자 연락처")
    private String contact;
    @Schema(description = "담당 직원 sgrp")
    private String sgrp;
}
