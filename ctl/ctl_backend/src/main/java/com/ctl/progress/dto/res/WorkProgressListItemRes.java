package com.ctl.progress.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressListItemRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "Invoice No.")
    private String invoiceNo;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "수입자명")
    private String companyName;

    @Schema(description = "등급 (D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "상태 (REQUEST, WAITING, COMPLETE, AUTO)")
    private WorkProgressStatus status;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "검증일시 (validation_datetime)")
    private LocalDateTime validationDatetime;

    @Schema(description = "Rule별 판정 결과 (판정 시점 스냅샷)")
    private WorkProgressRuleDecisionRes ruleDecisions;
}
