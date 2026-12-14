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
public class MemberOverviewRes {
    @Schema(description = "대표 관리자 수")
    private Long level3UserCount;
    @Schema(description = "어제 기준 대표 관리자 수")
    private Long yesterdayLevel3UserCount;
    @Schema(description = "관리자 수")
    private Long level4UserCount;
    @Schema(description = "어제 기준 관리자 수")
    private Long yesterdayLevel4UserCount;
    @Schema(description = "팀원 수")
    private Long level5UserCount;
    @Schema(description = "어제 기준 팀원 수")
    private Long yesterdayLevel5UserCount;
    @Schema(description = "팀 수")
    private Long teamCount;
    @Schema(description = "어제 기준 팀 수")
    private Long yesterdayTeamCount;
    @Schema(description = "대기 수")
    private Long waitingCount;
    @Schema(description = "어제 기준 대기 수")
    private Long yesterdayWaitingCount;
    @Schema(description = "거절 수")
    private Long returnedCount;
    @Schema(description = "어제 기준 거절 수")
    private Long yesterdayReturnedCount;
}
