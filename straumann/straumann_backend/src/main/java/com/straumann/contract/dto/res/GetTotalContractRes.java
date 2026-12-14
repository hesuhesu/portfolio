package com.straumann.contract.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTotalContractRes {
    @Schema(description = "총 계약 금액")
    private Long totalContractAmount;
    @Schema(description = "총 출고 가능 금액")
    private Long totalAvailableAmount;
    @Schema(description = "총 사용금액")
    private Long totalUsedAmount;
    @Schema(description = "남은 잔액")
    private Long totalRemainingAmount;
}
