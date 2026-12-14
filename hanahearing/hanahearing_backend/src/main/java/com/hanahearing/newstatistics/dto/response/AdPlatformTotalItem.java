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
@Schema(description = "플랫폼별 광고비 총액 차트 응답")
public class AdPlatformTotalItem {

    @Schema(description = "플랫폼명", example = "구글 SA")
    private String platformName;

    @Schema(description = "총 광고비", example = "52000000")
    private Long totalAmount;
}
