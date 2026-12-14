package com.hanahearing.orders.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class OrdersKeyTree {
    private Long ordersId;
    private List<OrdersItemKeyNode> ordersItemIds;

    @Getter
    @Setter
    public static class OrdersItemKeyNode {
        private Long ordersItemId;
        private List<OrdersItemDocumentKeyNode> ordersItemDocumentIds;
    }
    @Getter
    @Setter
    public static class OrdersItemDocumentKeyNode {
        private Long ordersItemDocumentId;
        private List<OrdersItemDocumentFileKeyNode> ordersItemDocumentFileIds;
    }

    @Getter
    @Setter
    public static class OrdersItemDocumentFileKeyNode {
        private Long ordersItemDocumentFileId;
        private String fileKey;
        private String fileUrl;
        private String fileOrgname;
    }

}
