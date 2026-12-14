package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressOriginDataComparisonSummaryRes {

    @Schema(description = "일치 여부")
    private Boolean matched;

    @Schema(description = "카드 제목")
    private String title;

    @Schema(description = "상세 설명 (Line 1: $… + …)")
    private String detailText;

    @Schema(description = "라인 금액 합계")
    private BigDecimal lineSum;

    @Schema(description = "Invoice Total")
    private BigDecimal invoiceTotal;
}
