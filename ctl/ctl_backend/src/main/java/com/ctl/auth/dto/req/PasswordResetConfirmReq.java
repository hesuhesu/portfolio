package com.ctl.auth.dto.req;

import com.ctl.common.validation.MemberLoginId;
import com.ctl.common.validation.MemberPassword;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PasswordResetConfirmReq {

    @NotBlank(message = "아이디는 필수입니다.")
    @MemberLoginId
    @Schema(description = "로그인 아이디", example = "hong12")
    private String loginId;

    @NotBlank(message = "인증번호는 필수입니다.")
    @Pattern(regexp = "\\d{6}", message = "인증번호는 6자리 숫자입니다.")
    @Schema(description = "6자리 인증번호", example = "482910")
    private String code;

    @NotBlank(message = "새 비밀번호는 필수입니다.")
    @MemberPassword
    @Schema(description = "새 비밀번호")
    private String newPassword;

    @NotBlank(message = "비밀번호 확인은 필수입니다.")
    @Schema(description = "비밀번호 확인")
    private String confirmPassword;
}
