package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 기록 헤더 — `mo_ema` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 기록 헤더")
public class Ema {

    @Schema(description = "EMA 기록 ID")
    private Long emaId;

    @Schema(description = "앱 코드 ID")
    private Long appCodeId;

    @Schema(description = "EMA 기록일")
    private LocalDate emaDate;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;
}
