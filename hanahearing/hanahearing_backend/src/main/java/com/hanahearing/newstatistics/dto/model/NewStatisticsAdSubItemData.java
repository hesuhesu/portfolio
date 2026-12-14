package com.hanahearing.newstatistics.dto.model;

import com.hanahearing.domain.NewStatisticsAdSub;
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
@Schema(description = "신규 통계 광고비(플랫폼) Item Data")
public class NewStatisticsAdSubItemData {

    @Schema(description = "신규 통계 광고비(플랫폼) ID")
    private Long newStatisticsAdSubId;

    @Schema(description = "신규 통계 광고비(채널) ID")
    private Long newStatisticsAdId;

    @Schema(description = "신규 통계 플랫폼 ID")
    private Long newStatisticsPlatformId;

    @Schema(description = "플랫폼명")
    private String platformName;

    @Schema(description = "채널명")
    private String channelName;

    @Schema(description = "금액")
    private Long price;

    @Schema(description = "생성시간")
    private LocalDateTime createdAt;

    @Schema(description = "업데이트시간")
    private LocalDateTime updatedAt;

    public static NewStatisticsAdSubItemData from(NewStatisticsAdSub entity) {
        if (entity == null) {
            return null;
        }
        return NewStatisticsAdSubItemData.builder()
                .newStatisticsAdSubId(entity.getNewStatisticsAdSubId())
                .newStatisticsAdId(entity.getNewStatisticsAdId())
                .newStatisticsPlatformId(entity.getNewStatisticsPlatformId())
                .price(entity.getPrice())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static NewStatisticsAdSubItemData from(
            NewStatisticsAdSub entity, String platformName) {
        NewStatisticsAdSubItemData item = from(entity);
        if (item != null) {
            item.setPlatformName(platformName);
        }
        return item;
    }

    public static NewStatisticsAdSubItemData from(
            NewStatisticsAdSub entity, String platformName, String channelName) {
        NewStatisticsAdSubItemData item = from(entity);
        if (item != null) {
            item.setPlatformName(platformName);
            item.setChannelName(channelName);
        }
        return item;
    }
}
