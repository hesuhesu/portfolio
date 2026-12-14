package com.straumann.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetContractRes {
    @Schema(description = "거래일")
    private LocalDate transactionDate;
    @Schema(description = "거래처명")
    private String vendorName;
    @Schema(description = "계약기간")
    private LocalDate contractDate;
    @Schema(description = "계약금액")
    private Long contractAmount;
    @Schema(description = "사용금액")
    private Long usedAmount;
    @Schema(description = "담당자")
    private String personInChargeName;
}
