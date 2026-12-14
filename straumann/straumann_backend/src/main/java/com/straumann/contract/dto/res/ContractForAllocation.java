package com.straumann.contract.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ContractForAllocation {
    private Long contractId;
    private String code;
    private LocalDate contractDate;
    private Long contractAmount;
}
