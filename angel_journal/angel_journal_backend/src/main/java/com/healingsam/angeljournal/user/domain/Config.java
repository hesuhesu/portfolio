package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 시스템 설정 도메인
 */
@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "시스템 설정")
public class Config {

    @Schema(description = "설정 PK")
    private Integer idx;

    @Schema(description = "설정 타입 (예: AUTH_WAY)")
    private String type;

    @Schema(description = "설정 값 (예: EMAIL, SMS, EMAIL|SMS)")
    private String value;

    @Schema(description = "생성 일시")
    private LocalDateTime createdDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedDt;
}
