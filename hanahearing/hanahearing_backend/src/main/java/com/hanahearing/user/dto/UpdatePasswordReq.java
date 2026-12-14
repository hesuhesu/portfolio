package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
public class UpdatePasswordReq {
    @Schema(description = "사용자 로그인 ID", example = "test12345_1")
    @NotEmpty(message = "로그인 ID가 필요합니다.")
    private String loginId;

    @Schema(description = "이메일", example = "")
    @NotEmpty(message = "이메일을 입력해주세요")
    private String email;

    @Schema(description = "UUID key", example = "")
    @NotEmpty(message = "key를 입력해주세요")
    private String key;

    @Schema(description = "패스워드, 영문/숫자/특수문자 중에 2가지 이상 포함하여 8~16자리로 넣어야 성공", example = "abcd1234")
    @NotEmpty(message = "패스워드를 입력해주세요")
    private String password;
}
