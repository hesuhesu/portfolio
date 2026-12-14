package com.straumann.vendor.transaction.dto.res;

import com.straumann.common.TimeRes;
import com.straumann.vendor.transaction.dto.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetTransactionHistoryRes extends TimeRes {
    @Schema(description = "pk값(balance, sales, payment)")
    private Long id;
    @Schema(description = "Calendar Day")
    private LocalDate calendarDay;
    @Schema(description = "Material")
    private String material;
    @Schema(description = "Invoiced Amount")
    private Long invoicedAmount;
    @Schema(description = "Invoiced Quantity")
    private Long invoicedQuantity;
    @Schema(description = "Price per Unit(incl, Tax)")
    private Long pricePerUnit;
    @Schema(description = "Initial Balance")
    private Long initialBalance;
    @Schema(description = "Payment")
    private Long payment;
    @Schema(description = "Current Balance")
    private Long currentBalance;
    @Schema(description = "데이터 유형(BALANCE, SALES, PAYMENT)")
    private TransactionType transactionType;
    @Schema(description = "식별자")
    private String identifyKey;
}
