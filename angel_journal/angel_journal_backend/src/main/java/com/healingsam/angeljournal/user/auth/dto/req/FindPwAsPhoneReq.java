package com.healingsam.angeljournal.user.auth.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FindPwAsPhoneReq {

    @Schema(description = "로그인 id")
    @NotBlank(message = "아이디를 입력해주세요.")
    private String id;

    @Schema(description = "이름")
    @NotBlank(message = "사용자 이름을 입력해주세요.")
    private String name;

    @Schema(description = "휴대전화")
    @Pattern(regexp = RegexPatterns.NO_HYPHEN, message = "휴대전화 번호는 하이픈(-)을 포함할 수 없습니다.")
    @NotBlank(message = "휴대전화 번호를 입력해주세요.")
    private String phoneNumber;

    @Schema(description = "휴대전화 인증번호")
    @NotBlank(message = "휴대전화 인증번호를 입력해주세요.")
    @Pattern(regexp = RegexPatterns.SIX_CODE, message = "인증번호 형식(6자리)을 확인해주세요.")
    private String phoneCode;
}
