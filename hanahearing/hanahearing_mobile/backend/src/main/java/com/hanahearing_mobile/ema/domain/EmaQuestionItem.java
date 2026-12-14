package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 질문 선택지 — `mo_ema_question_item` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 질문 선택지")
public class EmaQuestionItem {

    @Schema(description = "EMA 질문 선택지 ID")
    private Long emaQuestionItemId;

    @Schema(description = "EMA 질문 ID")
    private Long emaQuestionId;

    @Schema(description = "선택지 텍스트")
    private String text;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;
}
