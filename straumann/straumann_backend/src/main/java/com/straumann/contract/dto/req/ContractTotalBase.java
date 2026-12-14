package com.straumann.contract.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ContractTotalBase {
    private Long contractId;
    private String code;
    private LocalDate contractDate;
    private Long contractAmount;
    private Long remainingAmount;
}
