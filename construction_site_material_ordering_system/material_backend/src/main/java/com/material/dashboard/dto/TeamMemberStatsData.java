package com.material.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TeamMemberStatsData {
    private Long level5UserCount;
    private Long yesterdayLevel5UserCount;
    private Long waitingCount;
    private Long yesterdayWaitingCount;
    private Long returnedCount;
    private Long yesterdayReturnedCount;
}
