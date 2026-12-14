package com.ctl.approval.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 결재 대상자 목록 항목.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalApproverCandidateRes {

    @Schema(description = "회원 PK")
    private Long id;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "부서명")
    private String department;

    @Schema(description = "직책명")
    private String position;
}
