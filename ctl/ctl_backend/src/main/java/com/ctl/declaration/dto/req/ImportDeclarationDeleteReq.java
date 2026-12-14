package com.ctl.declaration.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ImportDeclarationDeleteReq {

    @NotBlank
    @Schema(description = "관리번호", example = "20263300083", requiredMode = Schema.RequiredMode.REQUIRED)
    private String managementNo;

    @NotBlank
    @Schema(description = "란번호2", example = "001", requiredMode = Schema.RequiredMode.REQUIRED)
    private String lineNo;

    @NotBlank
    @Schema(description = "행번호", example = "01", requiredMode = Schema.RequiredMode.REQUIRED)
    private String rowNo;
}
