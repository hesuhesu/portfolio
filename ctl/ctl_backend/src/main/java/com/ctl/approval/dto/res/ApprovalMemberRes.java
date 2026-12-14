package com.ctl.approval.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 승인 문서 상세의 회원(결재자 등) 정보.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalMemberRes {

    @Schema(description = "회원 PK")
    private Long id;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "직책명")
    private String position;
}
