package com.hanahearing.orders.dto.res;

import com.hanahearing.orders.dto.FindOrdersItemByOrdersData;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.dto.GetOrdersPaymentByOrdersData;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

import static com.hanahearing.orders.dto.GetOrdersData.setStatusDetail;

@Data
@AllArgsConstructor
@Builder
public class GetOrdersRes {
    @Schema(description = "", example = "")
    private GetOrdersData ordersData;

    @Schema(description = "", example = "")
    private List<FindOrdersItemByOrdersData> ordersItemDataList;

    @Schema(description = "", example = "")
    private GetOrdersPaymentByOrdersData ordersPaymentData;

    public static GetOrdersRes fromData(GetOrdersData ordersData, List<FindOrdersItemByOrdersData> ordersItemDataList, GetOrdersPaymentByOrdersData ordersPaymentData) {
        setStatusDetail(ordersData);
        return GetOrdersRes.builder()
                .ordersData(ordersData)
                .ordersItemDataList(ordersItemDataList)
                .ordersPaymentData(ordersPaymentData)
                .build();
    }
}
