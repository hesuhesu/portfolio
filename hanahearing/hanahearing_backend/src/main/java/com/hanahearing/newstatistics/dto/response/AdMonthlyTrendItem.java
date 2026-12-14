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
@Schema(description = "월별 광고비 추이 차트 응답")
public class AdMonthlyTrendItem {

    @Schema(description = "입력연월(yyyy-MM)", example = "2026-04")
    private String baseAt;

    @Schema(description = "총 광고비", example = "15000000")
    private Long totalAmount;
}
