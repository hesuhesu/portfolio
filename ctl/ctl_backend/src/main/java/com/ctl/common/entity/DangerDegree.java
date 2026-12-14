package com.ctl.common.entity;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import lombok.experimental.SuperBuilder;

@Schema(description = "위험도 등급")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class DangerDegree extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "스코어 범위")
    private BigDecimal scoreBoundary;

    @Schema(description = "가중치 범위")
    private BigDecimal weightBoundary;

    @Schema(description = "위험도 등급(D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "업체 (company_id), NULL이면 공통 위험도 등급 취급")
    private Long companyId;
}
