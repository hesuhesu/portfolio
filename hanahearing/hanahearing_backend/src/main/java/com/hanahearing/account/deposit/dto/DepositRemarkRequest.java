package com.hanahearing.account.deposit.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DepositRemarkRequest {
    @Schema(description = "예치금 내역 ID")
    private Long depositTransactionId;
    @Schema(description = "비고")
    private String remarks;
}
