package com.healingsam.angeljournal.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PasswordModifyReq {

    @Schema(description = "새 비밀번호")
    @NotBlank(message = "새 비밀번호를 입력해주세요.")
    private String password;

    @Schema(description = "새 비밀번호 확인")
    @NotBlank(message = "새 비밀번호 확인을 입력해주세요.")
    private String password2;

    @Schema(description = "인증 시 받은 토큰")
    @NotBlank(message = "토큰 정보가 누락되었습니다.")
    private String token;
}
