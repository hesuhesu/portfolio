package com.straumann.user.auth.dto.req;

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
public class AdminChangePasswordReq {
    @NotBlank
    @Schema(description = "현재 비밀번호")
    private String currentPassword;

    @NotBlank
    @Schema(description = "새 비밀번호 (형식 제한 없음)")
    private String newPassword;
}
