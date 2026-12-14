package com.hanahearing.orders.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateOrdersRes {
    @Schema(description = "주문 ID", example = " ")
    private Long ordersId;

    @Schema(description = "상품 index : 주문서 ID맵", example = " ")
    private Map<Integer, Long> ordersItemDocumentMap;

    public static CreateOrdersRes transferOrdersData(Long ordersId, Map<Integer, Long> ordersItemDocumentMap) {
        return new CreateOrdersRes(ordersId, ordersItemDocumentMap);
    }
}
