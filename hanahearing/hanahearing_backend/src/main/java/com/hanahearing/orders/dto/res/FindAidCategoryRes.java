package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.ProductCategory;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindAidCategoryRes {
    @Schema(description = "", example = " ")
    private Integer productCategoryId;

    @Schema(description = "", example = " ")
    private String categoryName;

    public static FindAidCategoryRes fromEntity(ProductCategory productCategory) {
        return FindAidCategoryRes.builder()
                .productCategoryId(productCategory.getProductCategoryId())
                .categoryName(productCategory.getCategoryName())
                .build();
    }

    public static List<FindAidCategoryRes> fromEntities(List<ProductCategory> productCategoryList) {
        return productCategoryList.stream()
                .map(FindAidCategoryRes :: fromEntity)
                .toList();
    }
}
