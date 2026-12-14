package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 질문 분기 조건 항목 — `mo_ema_question_branch_item` (복합 PK) */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 질문 분기 조건 항목")
public class EmaQuestionBranchItem {

    @Schema(description = "EMA 분기 규칙 ID (PK)")
    private Long emaQuestionBranchId;

    @Schema(description = "EMA 질문 선택지 ID (PK)")
    private Long emaQuestionItemId;
}
