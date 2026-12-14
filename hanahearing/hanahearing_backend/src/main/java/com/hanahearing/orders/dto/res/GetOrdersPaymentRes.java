package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.OrdersItem;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.dto.GetOrdersPaymentByOrdersData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

import static com.hanahearing.orders.dto.GetOrdersData.setOrdersItemExplain;

@Data
@AllArgsConstructor
@Builder
public class GetOrdersPaymentRes {
    @Schema(description = "", example = "")
    private GetOrdersData ordersData;

    @Schema(description = "", example = "")
    private GetOrdersPaymentByOrdersData ordersPaymentData;

    public static GetOrdersPaymentRes fromData(GetOrdersData ordersData, List<? extends OrdersItem> ordersItemList, GetOrdersPaymentByOrdersData ordersPaymentData) {
        setOrdersItemExplain(ordersData, ordersItemList);

        return GetOrdersPaymentRes.builder()
                .ordersData(ordersData)
                .ordersPaymentData(ordersPaymentData)
                .build();
    }
}
