package com.material.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TotalRequestRes {
    @Schema(description = "이틀 전 일자 누적 요청 수")
    private Long theDayBeforeYesterdayTotalRequest;
    @Schema(description = "어제 일자 누적 요청 수")
    private Long yesterdayTotalRequest;
}
