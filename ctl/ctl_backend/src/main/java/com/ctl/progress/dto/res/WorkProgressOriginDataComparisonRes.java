package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 원본 데이터 비교 전체 탭 응답 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressOriginDataComparisonRes {

    @Schema(description = "INV ↔ DR 비교 (헤더 + material 라인)")
    private WorkProgressInvDrComparisonRes invDr;

    @Schema(description = "B/L ↔ P/L 탭 비교 행")
    private List<WorkProgressOriginDataComparisonItemRes> blPlItems;

    @Schema(description = "INV 내부 검증 summary")
    private WorkProgressOriginDataComparisonSummaryRes invInternalSummary;

    @Schema(description = "Part 검증 탭 비교 행")
    private List<WorkProgressOriginDataComparisonItemRes> partItems;
}
