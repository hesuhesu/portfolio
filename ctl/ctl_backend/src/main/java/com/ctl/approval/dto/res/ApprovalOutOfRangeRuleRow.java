package com.ctl.approval.dto.res;

import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

/**
 * 이탈 Rule 목록 조회용 내부 매핑 DTO (MyBatis).
 */
@Getter
@Setter
public class ApprovalOutOfRangeRuleRow {

    private String reason;
    private Long rulePk;
    private String ruleId;
    private String condition;
    private BigDecimal riskScore;
    private BigDecimal weight;
    private String detail;
    private String purpose;
}
