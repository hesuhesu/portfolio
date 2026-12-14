package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 기록 코멘트 — `mo_ema_comment` (ema_round_id당 1행, 차수별 자유기술) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 기록 코멘트")
public class EmaComment {

    @Schema(description = "EMA 코멘트 ID")
    private Long emaCommentId;

    @Schema(description = "EMA 회차 ID")
    private Long emaRoundId;

    @Schema(description = "코멘트 내용")
    private String comment;

    @Schema(description = "코멘트 수정일시")
    private LocalDateTime commentUpdatedAt;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;
}
