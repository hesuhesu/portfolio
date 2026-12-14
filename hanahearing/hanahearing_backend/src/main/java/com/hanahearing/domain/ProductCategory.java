package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ProductCategory {
    @Schema(description = "상품 카테고리 ID")
    private Integer productCategoryId;

    @Schema(description = "카테고리 이름")
    private String categoryName;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "생성 일자")
    private LocalDate createdAt;

    @Schema(description = "수정 일자")
    private LocalDate updatedAt;

    @Schema(description = "카테고리 코드")
    private String categoryCode;
}
