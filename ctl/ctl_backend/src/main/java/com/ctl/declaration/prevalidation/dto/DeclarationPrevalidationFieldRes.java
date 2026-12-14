package com.ctl.declaration.prevalidation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeclarationPrevalidationFieldRes {

    @Schema(description = "필드 키")
    private String fieldKey;

    @Schema(description = "표시명")
    private String fieldLabel;

    @Schema(description = "기준값 (DR/PM/고정)")
    private String leftValue;

    @Schema(description = "신고서 값")
    private String rightValue;

    @Schema(description = "일치 여부")
    private boolean matched;
}
