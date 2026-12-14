package com.healingsam.angeljournal.user.verification.sms.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * SMS 인증번호 검증 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SmsVerificationReq {

    @NotBlank(message = "휴대폰번호 입력은 필수입니다.")
    @Pattern(regexp = RegexPatterns.PHONE, message = "올바른 휴대폰번호 형식이 아닙니다.")
    @Schema(description = "휴대폰번호 (01X-XXXX-XXXX)", example = "010-1234-5678")
    private String phoneNumber;

    @NotBlank(message = "인증번호 입력은 필수입니다.")
    @Pattern(regexp = "^[0-9]{6}$", message = "인증번호는 6자리 숫자여야 합니다.")
    @Schema(description = "SMS 인증번호 6자리", example = "123456")
    private String code;
}
