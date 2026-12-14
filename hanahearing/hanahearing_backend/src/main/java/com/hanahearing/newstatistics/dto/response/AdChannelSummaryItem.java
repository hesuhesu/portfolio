package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "채널별 광고비 요약")
public class AdChannelSummaryItem {

    @Schema(description = "채널 ID")
    private Long channelId;

    @Schema(description = "채널명")
    private String channelName;

    @Schema(description = "채널별 광고비 합계")
    private Long totalPrice;

    @Schema(description = "채널 내 플랫폼별 광고비 목록")
    private List<AdPlatformSummaryItem> platformList;
}
