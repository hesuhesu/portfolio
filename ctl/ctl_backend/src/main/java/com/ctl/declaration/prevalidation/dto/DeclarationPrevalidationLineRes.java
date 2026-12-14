package com.ctl.declaration.prevalidation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeclarationPrevalidationLineRes {

    @Schema(description = "란번호")
    private String lineNo;

    @Schema(description = "란 단위 필드 (세번 등)")
    private List<DeclarationPrevalidationFieldRes> fields;

    @Schema(description = "란·행 비교")
    private List<DeclarationPrevalidationRowRes> rows;
}
