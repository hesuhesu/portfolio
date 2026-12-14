package com.material.purchase.dto;

import io.swagger.v3.oas.annotations.Hidden;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertPurchaseRequestHistoryData {
    @Hidden
    private Long historyId;
    private Long purchaseRequestId;
    private LocalDate changeDate;
    private String changer;
    private String status;
    private String comment;
    private String changerUid;
}
