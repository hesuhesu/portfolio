package com.ctl.approval.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 이탈 Rule에 포함되는 룰 상세 정보.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalRuleDetailRes {

    @Schema(description = "룰 PK")
    private Long id;

    @Schema(description = "Rule ID")
    private String ruleId;

    @Schema(description = "검증조건")
    private String condition;

    @Schema(description = "Risk Score")
    private BigDecimal riskScore;

    @Schema(description = "가중치")
    private BigDecimal weight;

    @Schema(description = "상세")
    private String detail;

    @Schema(description = "목적")
    private String purpose;
}
