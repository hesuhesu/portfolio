package com.straumann.user.auth.dto.req;

import com.straumann.user.auth.annotation.ValidPassword;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChangePasswordReq {
    @Schema(description = "인증번호")
    private String authCode;
    @Schema(description = "기존 비밀번호")
    private String oldPassword;
    @NotBlank
    @ValidPassword
    @Schema(description = "새 비밀번호")
    private String newPassword;
}
