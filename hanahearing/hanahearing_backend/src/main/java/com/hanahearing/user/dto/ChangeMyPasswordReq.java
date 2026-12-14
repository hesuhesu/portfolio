package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
public class ChangeMyPasswordReq {
    @Schema(description = "현재 비밀번호")
    @NotEmpty(message = "현재 비밀번호를 입력해주세요")
    private String currentPassword;

    @Schema(description = "새 비밀번호 (영문/숫자/특수문자 중 2가지 이상, 8~16자)")
    @NotEmpty(message = "새 비밀번호를 입력해주세요")
    private String newPassword;
}
