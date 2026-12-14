package com.ctl.approval.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 승인 문서 목록 한 행 응답.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalDocumentListItemRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "Invoice No.")
    private String invoiceNo;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "위험도 등급 (D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "연결된 전체 Rule 건수")
    private Integer totalRuleCount;

    @Schema(description = "이탈 Rule(OUT_OF_RANGE) 건수")
    private Integer outOfRangeRuleCount;

    @Schema(description = "승인 요청일")
    private LocalDate requestDate;

    @Schema(description = "상태 (WAITING, REQUEST, COMPLETE)")
    private WorkProgressStatus status;
}
