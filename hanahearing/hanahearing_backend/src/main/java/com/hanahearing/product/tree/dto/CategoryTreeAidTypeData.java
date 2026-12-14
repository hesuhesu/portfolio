package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CategoryTreeAidTypeData {
    @Schema(description = "", example = " ")
    private Long hearingAidTypeId;

    @Schema(description = "", example = " ")
    private String typeValue;

    public CategoryTreeAidTypeData(Long hearingAidTypeId, String typeValue) {
        this.hearingAidTypeId = hearingAidTypeId;
        this.typeValue = typeValue;
    }
}
