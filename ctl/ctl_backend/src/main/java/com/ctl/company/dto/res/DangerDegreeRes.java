package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DangerDegreeRes {

    @Schema(description = "위험도 등급 PK")
    private Long id;

    @Schema(description = "위험도 등급(D0~D3)")
    private ProgressDegree degree;

    @Schema(description = "Score 범위(이하)")
    private BigDecimal scoreBoundary;

    @Schema(description = "가중치 범위")
    private BigDecimal weightBoundary;
}
