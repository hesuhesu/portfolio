package com.hanahearing.newstatistics.dto.model;

import com.hanahearing.domain.NewStatisticsPlatform;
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
@Schema(description = "신규 통계 광고비 플랫폼 Item Data")
public class NewStatisticsPlatformItemData {

    @Schema(description = "신규 통계 플랫폼 ID")
    private Long newStatisticsPlatformId;

    @Schema(description = "신규 통계 채널 ID")
    private Long newStatisticsChannelId;

    @Schema(description = "채널명")
    private String channelName;

    @Schema(description = "플랫폼명")
    private String name;

    @Schema(description = "생성시간")
    private LocalDateTime createdAt;

    @Schema(description = "업데이트시간")
    private LocalDateTime updatedAt;

    public static NewStatisticsPlatformItemData from(NewStatisticsPlatform entity) {
        if (entity == null) {
            return null;
        }
        return NewStatisticsPlatformItemData.builder()
                .newStatisticsPlatformId(entity.getNewStatisticsPlatformId())
                .newStatisticsChannelId(entity.getNewStatisticsChannelId())
                .name(entity.getName())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static NewStatisticsPlatformItemData from(
            NewStatisticsPlatform entity, String channelName) {
        NewStatisticsPlatformItemData item = from(entity);
        if (item != null) {
            item.setChannelName(channelName);
        }
        return item;
    }
}
