package com.hanahearing.newstatistics.dto.model;

import com.hanahearing.domain.NewStatisticsChannel;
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
@Schema(description = "신규 통계 광고비 채널 Item Data")
public class NewStatisticsChannelItemData {

    @Schema(description = "신규 통계 채널 ID")
    private Long newStatisticsChannelId;

    @Schema(description = "채널명")
    private String name;

    @Schema(description = "생성시간")
    private LocalDateTime createdAt;

    @Schema(description = "업데이트시간")
    private LocalDateTime updatedAt;

    public static NewStatisticsChannelItemData from(NewStatisticsChannel entity) {
        if (entity == null) {
            return null;
        }
        return NewStatisticsChannelItemData.builder()
                .newStatisticsChannelId(entity.getNewStatisticsChannelId())
                .name(entity.getName())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
