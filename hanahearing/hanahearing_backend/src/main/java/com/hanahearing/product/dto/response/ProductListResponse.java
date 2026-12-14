package com.hanahearing.product.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import java.util.List;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "상품 정보 response(상품 조회 화면, 개수 포함")
public class ProductListResponse {

    @Schema(description = "총 개수")
    private Long total;
    @Schema(description = "상품 리스트")
    private List<ProductResponseData> items;

}
