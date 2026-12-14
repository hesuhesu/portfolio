package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.orders.dto.ProductViewForOrdersData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FindProductForOrdersRes {
    @Schema(description = "주문 상품 리스트", example = "")
    private List<ProductViewForOrdersData> productViewForOrdersDataList;

    @Schema(description = "토탈 카운트", example = "")
    private int totalCount;

    public static FindProductForOrdersRes fromViews(Franchise franchise, int totalCount, List<ProductDetailView> productDetailViewList) {
        return FindProductForOrdersRes.builder()
                .productViewForOrdersDataList(ProductViewForOrdersData.fromViews(franchise, productDetailViewList))
                .totalCount(totalCount)
                .build();
    }
}
