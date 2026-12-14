package com.healingsam.angeljournal.user.auth.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FindPwAsEmailReq {

    @Schema(description = "로그인 id")
    @NotBlank(message = "아이디를 입력해주세요.")
    private String id;

    @Schema(description = "이름")
    @NotBlank(message = "사용자 이름을 입력해주세요.")
    private String name;

    @Schema(description = "이메일")
    @NotBlank(message = "이메일 주소를 입력해주세요.")
    private String email;

    @Schema(description = "이메일 인증번호")
    @NotBlank(message = "이메일 인증번호를 입력해주세요.")
    @Pattern(regexp = RegexPatterns.SIX_CODE, message = "인증번호 형식(6자리)을 확인해주세요.")
    private String emailCode;
}
