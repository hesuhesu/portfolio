package com.straumann.vendor.transaction.dto.req;

import com.straumann.common.TimeRes;
import com.straumann.vendor.transaction.dto.enums.TransactionType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;
@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class TransactionHistoryRow extends TimeRes {
    private Long id;
    private LocalDate calendarDay;
    private String material;
    private Long invoicedAmount;
    private Long invoicedQuantity;
    private Long pricePerUnit;
    private Long initialBalance;
    private Long payment;
    private Integer sortOrder;
    private TransactionType transactionType;
    private String identifyKey;
}
