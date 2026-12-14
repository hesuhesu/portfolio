package com.ctl.common.entity;

import com.ctl.common.entity.enums.RuleDecisionType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "룰 판정 결과")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RuleDecisionResult {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "업무 진행 현황 외래키")
    private Long progressStatusId;

    @Schema(description = "Rule_ID (판정 시점 스냅샷)")
    private String ruleId;

    @Schema(description = "판정(IN_RANGE, OUT_OF_RANGE)")
    private RuleDecisionType decision;

    @Schema(description = "사유")
    private String reason;

    @Schema(description = "업체 PK (판정 시점 스냅샷, NULL이면 공통 룰)")
    private Long companyId;

    @Schema(description = "검증조건 (판정 시점 스냅샷)")
    private String condition;

    @Schema(description = "Risk Score (판정 시점 스냅샷)")
    private BigDecimal riskScore;

    @Schema(description = "가중치 (판정 시점 스냅샷)")
    private BigDecimal weight;

    @Schema(description = "상세 (판정 시점 스냅샷)")
    private String detail;

    @Schema(description = "목적 (판정 시점 스냅샷)")
    private String purpose;
}
