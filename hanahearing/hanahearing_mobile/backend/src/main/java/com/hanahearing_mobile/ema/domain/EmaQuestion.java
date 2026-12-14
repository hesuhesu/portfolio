package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 질문 마스터 — `mo_ema_question` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 질문 마스터")
public class EmaQuestion {

    @Schema(description = "EMA 질문 ID")
    private Long emaQuestionId;

    @Schema(description = "질문 코드")
    private String code;

    @Schema(description = "질문 텍스트")
    private String text;

    @Schema(description = "시작 질문 여부")
    private Boolean isStart;

    @Schema(description = "다중 응답 허용 여부")
    private Boolean isMultiResponse;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;
}
