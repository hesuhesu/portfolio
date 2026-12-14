package com.healingsam.angeljournal.user.authentication.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LoginRequest {
    @Schema(description = "사용자 로그인 ID")
    @NotEmpty(message = "아이디는 빈 값이 될 수 없습니다.")
    private String loginId;

    @Schema(description = "패스워드")
    @NotEmpty(message = "비밀번호는 빈 값이 될 수 없습니다.")
    private String password;
}
