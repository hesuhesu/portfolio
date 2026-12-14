package com.hanahearing.taxinvoice.dto;

import com.hanahearing.domain.OrdersItem;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;


@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
@Getter
@Setter
public class OrdersItemJoin extends OrdersItem {

    @Schema(description = "Z - 영세, T - 과세")
    private String taxType;

    @Schema(description = "선결제 품목 연결된 판매 상세 ID")
    private Long saleDetailId;

    public boolean isTaxFree() {
        return taxType.equals("Z");
    }
}
