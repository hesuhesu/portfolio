package com.hanahearing.product.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "상품 종류 정보 상세 response(상품 분류 화면)")
public class ProductCategoryDetailResponse {

    @Schema(description = "상품 종류 ID")
    private String productCategoryId;
    @Schema(description = "상품 종류명")
    private String productCategoryName;

    @Schema(description = "분류 ID(상품 종류 ID와 같음")
    private String categoryId;
    @Schema(description = "분류명(상품 종류명과 같음)")
    private String categoryName;
    @Schema(description = "분류 코드(상품 분류 화면에서 입력)")
    private String categoryCode;
    @Schema(description = "생성일")
    private LocalDate createdAt;
    @Schema(description = "수정일")
    private LocalDate updatedAt;

}
