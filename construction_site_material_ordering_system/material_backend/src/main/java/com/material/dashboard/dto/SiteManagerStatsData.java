package com.material.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SiteManagerStatsData {
    private Long level3UserCount;
    private Long yesterdayLevel3UserCount;
    private Long level4UserCount;
    private Long yesterdayLevel4UserCount;
    private Long waitingCount;
    private Long yesterdayWaitingCount;
    private Long returnedCount;
    private Long yesterdayReturnedCount;
}
