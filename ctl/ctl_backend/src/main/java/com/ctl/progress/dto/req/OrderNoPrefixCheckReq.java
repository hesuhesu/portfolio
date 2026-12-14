package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderNoPrefixCheckReq {

    @Schema(description = "Invoice No", example = "815835721")
    @NotBlank
    private String invoiceNo;

    @Schema(description = "검사할 prefix", example = "35")
    @NotBlank
    private String prefix;
}
