package com.ctl.common.entity;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 업무 진행 현황 (progress_status 테이블)
 */
@Schema(description = "업무 진행 현황")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProgressStatus {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "invoice No")
    private String invoiceNo;

    @Schema(description = "B/L no")
    private String billOfLandingNumber;

    @Schema(description = "수입자 (company 외래키)")
    private Long companyId;

    @Schema(description = "RISK_SCORE")
    private BigDecimal riskScore;

    @Schema(description = "등급(D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "상태(REQUEST, WAITING, COMPLETE, AUTO)")
    private WorkProgressStatus status;

    @Schema(description = "검증일")
    private LocalDate validationDate;

    @Schema(description = "승인 요청일")
    private LocalDate requestDate;

    @Schema(description = "승인자 (member의 외래키)")
    private Long approverId;

    @Schema(description = "판단 로그")
    private String decisionLog;

    @Schema(description = "업로드 담당자(member의 외래키)")
    private Long uploaderId;

    @Schema(description = "수입자 이름(회사이름은 나와있는데 업체관리에는 없는 경우를 대비)")
    private String companyName;

    @Schema(description = "긴급 여부 (tinyint)")
    private Boolean isEmergency;
}
