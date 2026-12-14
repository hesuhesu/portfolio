package com.straumann.vendor.transaction.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertSaleHistoryReq {
    private int excelRowNum;
    private String soldToParty;
    private LocalDateTime createdOn;
    private String material;
    private String description;
    private Integer orderQuantity;
    private Integer netPrice;
    private Integer netValue;
    private String identifyKey;
    private String salesDocument;
    private String name1;
    private String salesDocumentType;
    private String status;
    private String purchaseOrderNumber;
    private String vendorName;
    private String sdInvoiceNo;
    private Integer netSalesLc;
    private Integer invoicedQuantity;
    private Integer taxAmountLc;
    private Integer avgNetPriceLc;
    private Integer pricePerUnit;
    private Integer invoicedAmount;
}
