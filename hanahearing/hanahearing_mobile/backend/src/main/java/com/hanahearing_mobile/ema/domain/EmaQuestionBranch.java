package com.hanahearing_mobile.ema.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 질문 분기 규칙 — `mo_ema_question_branch` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 질문 분기 규칙")
public class EmaQuestionBranch {

    @Schema(description = "EMA 분기 규칙 ID")
    private Long emaQuestionBranchId;

    @Schema(description = "EMA 질문 ID")
    private Long emaQuestionId;

    @Schema(description = "분기 시 다음 질문 ID")
    private Long nextEmaQuestionId;

    @Schema(description = "기본 분기 여부")
    private Boolean isDefault;

    @Schema(description = "조건 타입 (ANY, ALL)")
    private String conditionType;

    @Schema(description = "우선순위")
    private Integer priority;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;
}
