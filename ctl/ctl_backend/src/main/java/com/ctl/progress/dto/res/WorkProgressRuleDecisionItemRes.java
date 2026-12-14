package com.ctl.progress.dto.res;

import com.ctl.common.entity.enums.RuleDecisionType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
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
public class WorkProgressRuleDecisionItemRes {

    @Schema(description = "Rule ID (rule.rule_id)")
    private String ruleId;

    @Schema(description = "검증 조건 (rule.condition)")
    private String condition;

    @Schema(description = "상세 (rule.detail)")
    private String detail;

    @Schema(description = "판정 사유 (AI reason)")
    private String reason;

    @Schema(description = "판정 (IN_RANGE: 정상, OUT_OF_RANGE: 오류)")
    private RuleDecisionType decision;

    @Schema(description = "Risk Score (rule.risk_score)")
    private BigDecimal riskScore;

    @Schema(description = "가중치 (rule.weight)")
    private BigDecimal weight;
}
