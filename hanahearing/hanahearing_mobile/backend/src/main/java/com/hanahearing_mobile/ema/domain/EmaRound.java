package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 회차 — `mo_ema_round` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 회차")
public class EmaRound {

    @Schema(description = "EMA 회차 ID")
    private Long emaRoundId;

    @Schema(description = "EMA 기록 ID")
    private Long emaId;

    @Schema(description = "일일 회차 순서 (1~4)")
    private Integer dailySequence;

    @Schema(description = "시작 시각")
    private LocalDateTime startAt;

    @Schema(description = "종료 시각")
    private LocalDateTime endAt;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;
}
