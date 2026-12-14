package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DeclDrCompareReq {

    @Schema(description = "비교 기준 Invoice No (신고서 component_1 / DR delivery_no)", example = "815835721")
    @NotBlank
    private String invoiceNo;
}
