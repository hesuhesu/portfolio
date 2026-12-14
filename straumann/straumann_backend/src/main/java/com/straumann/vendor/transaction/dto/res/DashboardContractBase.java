package com.straumann.vendor.transaction.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashboardContractBase {
    private Long contractId;
    private String code;
    private LocalDate contractDate;
    private Long contractAmount;
    private String vendorName;
    private String personInChargeName;
}
