package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "통계 요약 광고비 조인 결과 (Mapper용 flat 구조)")
public class StatSummaryAdData {

    @Schema(description = "채널 ID")
    private Long channelId;

    @Schema(description = "채널명")
    private String channelName;

    @Schema(description = "플랫폼 ID")
    private Long platformId;

    @Schema(description = "플랫폼명")
    private String platformName;

    @Schema(description = "금액")
    private Long price;
}
