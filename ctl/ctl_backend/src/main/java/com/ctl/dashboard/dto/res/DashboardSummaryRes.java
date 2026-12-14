package com.ctl.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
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
public class DashboardSummaryRes {

    @Schema(description = "금일 업로드 건수 (validation_datetime이 오늘인 progress_status)")
    private int todayUploadCount;

    @Schema(description = "검토 필요 건수 (status가 WAITING 또는 REQUEST)")
    private int reviewNeededCount;

    @Schema(description = "승인 대기 건수 (status가 REQUEST)")
    private int approvalPendingCount;

    @Schema(description = "승인 완료 건수 (status가 COMPLETE)")
    private int approvalCompleteCount;
}
