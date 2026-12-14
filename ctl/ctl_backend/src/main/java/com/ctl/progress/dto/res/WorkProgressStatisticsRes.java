package com.ctl.progress.dto.res;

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
public class WorkProgressStatisticsRes {

    @Schema(description = "전체 건수 (status 필터 제외, 나머지 검색 조건 적용)")
    private int total;

    @Schema(description = "검토 대기 (WAITING)")
    private int waitingCount;

    @Schema(description = "승인 완료 (COMPLETE)")
    private int completeCount;

    @Schema(description = "자동 처리 (AUTO)")
    private int autoCount;

    @Schema(description = "승인 요청 (REQUEST)")
    private int requestCount;
}
