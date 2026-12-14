package com.ctl.company.dto.req;

import com.ctl.common.entity.enums.ProgressDegree;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DangerDegreeUpsertItemReq {

    @NotNull(message = "위험도 등급은 필수입니다.")
    @Schema(description = "위험도 등급(D0~D3)", example = "D0")
    private ProgressDegree degree;

    @NotNull(message = "Score 범위는 필수입니다.")
    @Schema(description = "Score 범위(이하)", example = "10.00")
    private BigDecimal scoreBoundary;

    @NotNull(message = "가중치 범위는 필수입니다.")
    @Schema(description = "가중치 범위", example = "1.00")
    private BigDecimal weightBoundary;
}
