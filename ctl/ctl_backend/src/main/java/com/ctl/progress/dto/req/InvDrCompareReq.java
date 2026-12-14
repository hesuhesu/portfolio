package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InvDrCompareReq {

    @Schema(description = "비교 기준 Invoice No", example = "815835721")
    @NotBlank
    private String invoiceNo;
}
