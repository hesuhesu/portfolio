package com.hanahearing.newstatistics.dto.model;

import com.hanahearing.domain.NewStatisticsAd;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 광고비(채널) Item Data")
public class NewStatisticsAdItemData {

    @Schema(description = "신규 통계 광고비(채널) ID")
    private Long newStatisticsAdId;

    @Schema(description = "신규 통계 ID")
    private Long newStatisticsId;

    @Schema(description = "신규 통계 채널 ID")
    private Long newStatisticsChannelId;

    @Schema(description = "채널명")
    private String channelName;

    @Schema(description = "채널별 광고비 합계")
    private Long totalAdPrice;

    @Schema(description = "생성시간")
    private LocalDateTime createdAt;

    @Schema(description = "업데이트시간")
    private LocalDateTime updatedAt;

    @Schema(description = "플랫폼별 광고비 목록")
    private List<NewStatisticsAdSubItemData> subList;

    public static NewStatisticsAdItemData from(NewStatisticsAd entity) {
        if (entity == null) {
            return null;
        }
        return NewStatisticsAdItemData.builder()
                .newStatisticsAdId(entity.getNewStatisticsAdId())
                .newStatisticsId(entity.getNewStatisticsId())
                .newStatisticsChannelId(entity.getNewStatisticsChannelId())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

    public static NewStatisticsAdItemData from(
            NewStatisticsAd entity, String channelName) {
        NewStatisticsAdItemData item = from(entity);
        if (item != null) {
            item.setChannelName(channelName);
        }
        return item;
    }
}
