package com.ctl.member.dto.res;

import com.ctl.common.model.MemberStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberListItemRes {

    @Schema(description = "회원 PK")
    private Long id;

    @Schema(description = "회원 UUID")
    private String identifyKey;

    @Schema(description = "로그인 아이디")
    private String loginId;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "부서명")
    private String department;

    @Schema(description = "직책명")
    private String position;

    @Schema(description = "회원 상태 (ACTIVE, IDLE, LOCKED)")
    private MemberStatus status;
}
