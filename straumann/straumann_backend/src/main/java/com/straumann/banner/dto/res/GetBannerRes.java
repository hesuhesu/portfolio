package com.straumann.banner.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetBannerRes {
    @Schema(description = "배너 ID")
    private Long bannerId;
    @Schema(description = "사용 여부")
    private Boolean isUse;
    @Schema(description = "배너 연결 주소")
    private String connectAddress;
    @Schema(description = "배너 파일 원본 이름")
    private String originalFileName;
    @Schema(description = "배너 이미지 url")
    private String url;
}
