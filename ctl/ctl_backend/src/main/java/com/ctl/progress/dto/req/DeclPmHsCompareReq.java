package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DeclPmHsCompareReq {

    @Schema(description = "업체 PK", example = "1")
    @NotNull
    private Long companyId;

    @Schema(description = "비교 기준 Invoice No (신고서 component_1)", example = "815835721")
    @NotBlank
    private String invoiceNo;
}
