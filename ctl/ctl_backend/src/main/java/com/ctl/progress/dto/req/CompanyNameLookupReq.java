package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompanyNameLookupReq {

    @Schema(description = "업체 PK", example = "1")
    @NotNull
    private Long companyId;
}
