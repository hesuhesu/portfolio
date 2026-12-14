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
public class DeclarationPrevalidationRowRes {

    @Schema(description = "행번호")
    private String rowNo;

    @Schema(description = "란·행 필드 비교")
    private List<DeclarationPrevalidationFieldRes> fields;
}
