package com.straumann.contract.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SaleHistoryForAllocation {
    private Long saleHistoryId;
    private String code;
    private LocalDateTime createdOn;
    private Long netValue;
}
