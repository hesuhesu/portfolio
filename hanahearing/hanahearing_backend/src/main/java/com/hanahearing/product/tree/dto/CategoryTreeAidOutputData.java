package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CategoryTreeAidOutputData {
    @Schema(description = "", example = " ")
    private Long hearingAidOutputId;

    @Schema(description = "", example = " ")
    private String outputValue;

    public CategoryTreeAidOutputData(Long hearingAidOutputId, String outputValue) {
        this.hearingAidOutputId = hearingAidOutputId;
        this.outputValue = outputValue;
    }
}
