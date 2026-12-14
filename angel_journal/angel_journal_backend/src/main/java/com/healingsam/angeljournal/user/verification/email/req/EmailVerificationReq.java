package com.healingsam.angeljournal.user.verification.email.req;

import static com.healingsam.angeljournal.common.utils.RegexPatterns.EMAIL_SIMPLE;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmailVerificationReq {

    @NotBlank(message = "이메일 주소 입력은 필수입니다.")
    @Pattern(regexp = EMAIL_SIMPLE, message = "이메일 주소 형태가 옵바르지 않습니다.")
    @Schema(description = "이메일 주소")
    private String email;

    @NotBlank(message = "인증 코드 입력은 필수입니다.")
    @Schema(description = "이메일 인증 코드 6자리")
    private String code;
}
