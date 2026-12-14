package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TemplateTypeCountRes {

    @Schema(description = "B/L 템플릿 총 개수")
    private int blCount;

    @Schema(description = "INVOICE 템플릿 총 개수")
    private int invCount;

    @Schema(description = "P/L 템플릿 총 개수")
    private int plCount;
}
