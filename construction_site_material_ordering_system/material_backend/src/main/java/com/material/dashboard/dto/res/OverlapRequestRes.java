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
public class OverlapRequestRes {
    @Schema(description = "어제 일자 중복 요청 의심 건수")
    private Long yesterdayOverlapRequestCount;
    @Schema(description = "이틀 전 일자 중복 요청 의심 건수")
    private Long theDayBeforeYesterdayOverlapRequestCount;
    @Schema(description = "어제 일자 중복 의심 금액")
    private Long yesterdayOverlapRequestAmount;
    @Schema(description = "이틀 전 일자 중복 의심 금액")
    private Long theDayBeforeYesterdayOverlapRequestAmount;
}
