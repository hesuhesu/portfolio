package com.ctl.approval.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 이탈(OUT_OF_RANGE) Rule 한 건.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalOutOfRangeRuleRes {

    @Schema(description = "판정 사유")
    private String reason;

    @Schema(description = "룰 상세 정보")
    private ApprovalRuleDetailRes rule;
}
