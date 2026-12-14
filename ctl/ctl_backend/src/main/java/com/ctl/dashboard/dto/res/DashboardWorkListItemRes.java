package com.ctl.dashboard.dto.res;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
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
public class DashboardWorkListItemRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "위험도 등급 (D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "상태 (REQUEST, WAITING, COMPLETE, AUTO)")
    private WorkProgressStatus status;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "검토 필요 건수 (OUT_OF_RANGE 룰 판정 수)")
    private Integer reviewNeededCount;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "담당자 (업로드 담당자 이름)")
    private String uploaderName;

    @Schema(description = "Risk Score")
    private BigDecimal riskScore;

    @Schema(description = "검증일시 (validation_datetime)")
    private LocalDateTime validationDatetime;
}
