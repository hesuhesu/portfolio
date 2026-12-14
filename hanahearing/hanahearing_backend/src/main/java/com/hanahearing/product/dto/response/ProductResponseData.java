package com.hanahearing.product.dto.response;

import com.hanahearing.product.dto.ProductData;
import com.hanahearing.product.dto.ProductFileData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "상품 정보 response(상품 조회 화면)")
public class ProductResponseData {

    @Schema(description = "상품 정보 데이터", example = "")
    private ProductData productData;
    @Schema(description = "상품 썸네일 이미지")
    private ProductFileData thumbnail;

}
