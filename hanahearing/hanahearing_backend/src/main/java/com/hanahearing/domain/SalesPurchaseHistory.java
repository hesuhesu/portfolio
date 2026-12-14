package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SalesPurchaseHistory {

    private Long id;
    private Long salesPurchaseHistoryId;
    private Integer franchiseId;
    private Integer type;
    private String details;
    private String content;
    private String refTableName;
    private Long refTablePk;
    private LocalDate occurredAt;
    private Long totalAmount;
    private Integer registeredBy;
    private LocalDateTime createdAt;
    private LocalDateTime cancelledAt;

}
