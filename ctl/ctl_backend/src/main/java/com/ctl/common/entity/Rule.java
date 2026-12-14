package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import lombok.experimental.SuperBuilder;

@Schema(description = "룰 목록")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Rule extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "Rule_ID")
    private String ruleId;

    @Schema(description = "검증조건")
    private String condition;

    @Schema(description = "Risk Score")
    private BigDecimal riskScore;

    @Schema(description = "가중치")
    private BigDecimal weight;

    @Schema(description = "업체 (company 외래키) NULL이면 공통 룰 취급")
    private Long companyId;

    @Schema(description = "상세")
    private String detail;

    @Schema(description = "목적")
    private String purpose;
}
