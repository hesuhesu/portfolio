package com.straumann.vendor.common.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetVendorListRes {
    @Schema(description = "code")
    private String code;
    @Schema(description = "거래처 명")
    private String name;
}
