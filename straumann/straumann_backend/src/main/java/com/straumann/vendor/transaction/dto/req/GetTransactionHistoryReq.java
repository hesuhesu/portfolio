package com.straumann.vendor.transaction.dto.req;

import com.straumann.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetTransactionHistoryReq extends PaginationReq {
    @Schema(description = "시작 년")
    private int startYear;
    @Schema(description = "시작 월")
    private int startMonth;
    @Schema(description = "끝 년")
    private int endYear;
    @Schema(description = "끝 월")
    private int endMonth;
    @Schema(description = "거래처 코드")
    private String code;
}
