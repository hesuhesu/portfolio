package com.ctl.ocr.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.fasterxml.jackson.annotation.JsonInclude;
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
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ShippingDocumentRuleEvaluationRes {

    @Schema(description = "Invoice No. (묶음 기준)")
    private String invoiceNo;

    @Schema(description = "생성·갱신된 progress_status ID")
    private Long progressStatusId;

    @Schema(description = "판정한 룰 수")
    private int evaluatedRuleCount;

    @Schema(description = "OUT_OF_RANGE 룰 수")
    private int outOfRangeCount;

    @Schema(description = "합산 Risk Score (OUT_OF_RANGE만)")
    private BigDecimal riskScore;

    @Schema(description = "위험도 등급")
    private ProgressDegree degree;

    @Schema(description = "업무 진행 상태")
    private WorkProgressStatus status;
}
