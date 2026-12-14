package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "상품 종류 등록/수정 request")
public class ProductCategoryRequest {

    @Schema(description = "상품 종류명(분류명)")
    @NotNull(message = "상품분류명은 필수입니다.")
    private String categoryName;
    @Schema(description = "분류 코드(상품 분류 화면에서 입력)")
    private String categoryCode;

}
