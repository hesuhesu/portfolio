package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CategoryTreeProductCategoryData {
    @Schema(description = "", example = " ")
    private Integer productCategoryId;

    @Schema(description = "", example = " ")
    private String categoryName;

    public CategoryTreeProductCategoryData(Integer productCategoryId, String categoryName) {
        this.productCategoryId = productCategoryId;
        this.categoryName = categoryName;
    }
}
