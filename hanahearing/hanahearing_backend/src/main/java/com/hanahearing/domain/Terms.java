package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Terms {
    @Schema(description = "약관 ID")
    private Integer termsId;

    @Schema(description = "약관 제목")
    private String title;

    @Schema(description = "약관 내용")
    private String content;

    @Schema(description = "약관 버전")
    private String version;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "필수 약관 여부")
    private Boolean isMandatory;
}