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
public class InsertPaymentHistoryReq {
    private int excelRowNum;
    private String account;
    private LocalDateTime documentDate;
    private Integer amountInLocalCurrency;
    private String identifyKey;
}
