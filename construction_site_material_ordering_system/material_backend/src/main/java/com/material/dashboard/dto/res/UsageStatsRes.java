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
public class UsageStatsRes {
    @Schema(description = "이용 중인 건설 사 수")
    private Long usageCompanyCount;
    @Schema(description = "개설된 현장 수")
    private Long activeSiteCount;
    @Schema(description = "신규 피드백")
    private Long waitingInquiryCount;
    @Schema(description = "어제 기준 신규 피드백")
    private Long yesterdayWaitingInquiryCount;
    @Schema(description = "승인 대기 중인 건설 사 수")
    private Long waitingCompanyCount;
    @Schema(description = "어제 기준 승인 대기 중인 건설 사 수")
    private Long yesterdayWaitingCompanyCount;
    @Schema(description = "이용 중인 회원 수")
    private Long usageMemberCount;
}
