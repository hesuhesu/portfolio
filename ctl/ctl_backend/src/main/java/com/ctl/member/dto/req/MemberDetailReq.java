package com.ctl.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MemberDetailReq {

    @NotNull(message = "회원 PK는 필수입니다.")
    @Schema(description = "회원 PK", example = "1")
    private Long id;

    @NotBlank(message = "회원 UUID는 필수입니다.")
    @Schema(description = "회원 UUID", example = "a1b2c3d4-e5f6-7890-abcd-ef1234567890")
    private String identifyKey;
}
