package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CategoryTreePlatformData {
    @Schema(description = "", example = " ")
    private Integer platformId;

    @Schema(description = "", example = " ")
    private String platformName;

    public CategoryTreePlatformData(Integer platformId, String platformName) {
        this.platformId = platformId;
        this.platformName = platformName;
    }
}
