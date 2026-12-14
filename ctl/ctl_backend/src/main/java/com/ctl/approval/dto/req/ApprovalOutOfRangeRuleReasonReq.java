package com.ctl.approval.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 승인 요청 시 이탈 Rule별 사유 입력 DTO.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApprovalOutOfRangeRuleReasonReq {

    @NotNull(message = "ruleId는 필수입니다.")
    @Schema(description = "룰 PK (rule.id)", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long ruleId;

    @Schema(description = "이탈 Rule 승인 요청 사유 (선택)", example = "단가 변동 사유 확인 완료")
    private String reason;
}
