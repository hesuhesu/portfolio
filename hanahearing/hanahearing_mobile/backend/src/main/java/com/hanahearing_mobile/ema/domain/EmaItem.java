package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 회차별 응답 항목 — `mo_ema_item` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 회차별 응답 항목")
public class EmaItem {

    @Schema(description = "EMA 응답 항목 ID")
    private Long emaItemId;

    @Schema(description = "EMA 회차 ID")
    private Long emaRoundId;

    @Schema(description = "EMA 질문 선택지 ID")
    private Long emaQuestionItemId;
}
