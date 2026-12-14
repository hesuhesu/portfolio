package com.hanahearing.orders.utils;

import com.hanahearing.orders.dto.req.CreateOrdersReq;

import java.util.Objects;

public class OrdersItemTypeUtils {

    public static boolean isEarMold(CreateOrdersReq.OrdersItemReq ordersItemReq){
        return Objects.nonNull(ordersItemReq.getOrdersItemDocumentReq()) && "이어몰드".equals(ordersItemReq.getOrdersItemDocumentReq().getOrderType());
    }

    public static boolean isInTheEar(CreateOrdersReq.OrdersItemReq ordersItemReq){
        return Objects.nonNull(ordersItemReq.getOrdersItemDocumentReq()) && ("귓속형".equals(ordersItemReq.getOrdersItemDocumentReq().getOrderType()) ||
                "B".equals(ordersItemReq.getOrdersItemDocumentReq().getOrderType()) || "C".equals(ordersItemReq.getOrdersItemDocumentReq().getOrderType()));
    }

    public static boolean isOpenEar(CreateOrdersReq.OrdersItemReq ordersItemReq){
        return Objects.nonNull(ordersItemReq.getOrdersItemDocumentReq()) && "오픈형".equals(ordersItemReq.getOrdersItemDocumentReq().getOrderType());
    }
}
