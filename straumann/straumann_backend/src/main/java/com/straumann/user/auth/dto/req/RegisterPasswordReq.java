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
public class RegisterPasswordReq {
    @NotBlank
    @Schema(description = "현재 비밀번호")
    private String oldPassword;

    @NotBlank
    @ValidPassword
    @Schema(description = "바꿀 비밀번호")
    private String newPassword;
}
