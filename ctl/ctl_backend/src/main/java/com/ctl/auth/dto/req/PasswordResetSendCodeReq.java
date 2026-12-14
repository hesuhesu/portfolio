package com.ctl.auth.dto.req;

import com.ctl.common.validation.MemberEmail;
import com.ctl.common.validation.MemberLoginId;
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
public class PasswordResetSendCodeReq {

    @NotBlank(message = "아이디는 필수입니다.")
    @MemberLoginId
    @Schema(description = "로그인 아이디", example = "hong12")
    private String loginId;

    @NotBlank(message = "이메일은 필수입니다.")
    @MemberEmail
    @Schema(description = "등록 이메일", example = "hong@example.com")
    private String email;
}
