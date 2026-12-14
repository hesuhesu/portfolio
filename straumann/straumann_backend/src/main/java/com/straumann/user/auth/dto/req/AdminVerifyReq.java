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
public class AdminVerifyReq {
    @NotBlank
    @Schema(description = "관리자 아이디 (admin 고정)")
    private String id;

    @NotBlank
    @Schema(description = "현재 비밀번호")
    private String password;
}
