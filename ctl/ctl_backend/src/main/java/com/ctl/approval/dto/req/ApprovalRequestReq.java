package com.ctl.approval.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 승인 요청(업로드 담당자 → 결재자 지정) 요청 DTO.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApprovalRequestReq {

    @NotNull(message = "결재자 memberId는 필수입니다.")
    @Schema(description = "결재자 member PK (본인 제외)", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
    private Long approverMemberId;

    @Schema(description = "긴급 여부. true이면 결재자에게 긴급 메일 발송", example = "false")
    private Boolean isEmergency;

    @Valid
    @Schema(description = "이탈(OUT_OF_RANGE) Rule별 사유 목록")
    private List<ApprovalOutOfRangeRuleReasonReq> outOfRangeRuleReasons;
}
