package com.hanahearing.product.dto.response;

import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.dto.ProductFileData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "상품 상세 정보 response")
public class ProductDetailResponse {

    @Schema(description = "상품 정보 데이터", example = "")
    private ProductDetailData productDetailData;
    @Schema(description = "파일 종류별 목록 (THUMBNAIL, MANUAL, CERT 등)")
    private Map<String, List<ProductFileData>> filesByType;

}
