package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RuleUpdateReq {

    @NotNull(message = "룰 PK는 필수입니다.")
    @Schema(description = "룰 PK")
    private Long id;

    @NotBlank(message = "Rule ID는 필수입니다.")
    @Schema(description = "Rule ID", example = "R-001")
    private String ruleId;

    @NotBlank(message = "검증조건은 필수입니다.")
    @Schema(description = "검증조건", example = "수량 > 100")
    private String condition;

    @NotNull(message = "Risk Score는 필수입니다.")
    @Schema(description = "Risk Score", example = "80.5")
    private BigDecimal riskScore;

    @NotNull(message = "가중치는 필수입니다.")
    @Schema(description = "가중치", example = "1.2")
    private BigDecimal weight;

    @Schema(description = "상세", example = "고위험 물품 수량 초과")
    private String detail;

    @Schema(description = "목적", example = "리스크 사전 차단")
    private String purpose;
}
