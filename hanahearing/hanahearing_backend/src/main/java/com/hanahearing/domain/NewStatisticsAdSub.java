package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 광고비(플랫폼) 데이터 VO")
public class NewStatisticsAdSub {

    @Schema(description = "신규 통계 광고비(플랫폼) ID")
    private Long newStatisticsAdSubId;

    @Schema(description = "신규 통계 광고비(채널) ID")
    private Long newStatisticsAdId;

    @Schema(description = "신규 통계 플랫폼 ID")
    private Long newStatisticsPlatformId;

    @Schema(description = "금액")
    private Long price;

    @Schema(description = "생성시간")
    private LocalDateTime createdAt;

    @Schema(description = "업데이트시간")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 시간")
    private LocalDateTime deletedAt;
}
