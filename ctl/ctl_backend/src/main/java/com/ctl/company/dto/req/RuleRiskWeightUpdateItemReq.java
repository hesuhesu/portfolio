package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RuleRiskWeightUpdateItemReq {

    @NotNull(message = "룰 PK는 필수입니다.")
    @Schema(description = "룰 PK")
    private Long id;

    @NotNull(message = "Risk Score는 필수입니다.")
    @Schema(description = "Risk Score", example = "80.5")
    private BigDecimal riskScore;

    @NotNull(message = "가중치는 필수입니다.")
    @Schema(description = "가중치", example = "1.2")
    private BigDecimal weight;
}
