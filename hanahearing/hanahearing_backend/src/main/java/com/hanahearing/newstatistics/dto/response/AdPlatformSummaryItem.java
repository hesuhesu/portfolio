package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "플랫폼별 광고비 요약")
public class AdPlatformSummaryItem {

    @Schema(description = "플랫폼 ID")
    private Long platformId;

    @Schema(description = "플랫폼명")
    private String platformName;

    @Schema(description = "금액")
    private Long price;
}
