package com.ctl.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberCreateRes {

    @Schema(description = "회원 PK")
    private Long id;

    @Schema(description = "회원 UUID")
    private String identifyKey;

    @Schema(description = "로그인 아이디")
    private String loginId;

    @Schema(description = "이름")
    private String name;
}
