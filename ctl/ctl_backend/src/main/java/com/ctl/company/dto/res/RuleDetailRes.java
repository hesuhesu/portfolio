package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RuleDetailRes {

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

    @Schema(description = "공통룰 여부")
    private boolean commonRule;

    @Schema(description = "소속 업체")
    private TemplateCompanyRes company;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "등록자")
    private CompanyMemberRes createdBy;

    @Schema(description = "수정자")
    private CompanyMemberRes updatedBy;
}
