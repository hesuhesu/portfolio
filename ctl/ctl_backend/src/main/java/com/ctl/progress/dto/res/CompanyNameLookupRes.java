package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CompanyNameLookupRes {

    @Schema(description = "업체 PK")
    private Long companyId;

    @Schema(description = "업체명")
    private String companyName;
}
