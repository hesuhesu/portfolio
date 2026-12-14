package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 회원가입 시 약관 동의 및 전자서명 데이터
 */
@Data
public class SignupTermsAgreement {
    @Schema(description = "약관 ID")
    @NotNull(message = "약관 ID가 필요합니다.")
    private Integer termsId;

    @Schema(description = "RSA 서명값 (hex)")
    @NotBlank(message = "서명이 필요합니다.")
    private String signature;

    @Schema(description = "RSA 공개키 (PEM)")
    @NotBlank(message = "공개키가 필요합니다.")
    private String publicKey;

    @Schema(description = "약관 동의 내용의 SHA-256 해시 (hex)")
    @NotBlank(message = "약관 동의 내용 해시가 필요합니다.")
    private String agreementTextHash;

    @Schema(description = "동의 시각 (ISO 8601 형식)")
    @NotBlank(message = "동의 시각이 필요합니다.")
    private String agreedAt;

    @Schema(description = "사용자 에이전트")
    @NotBlank(message = "사용자 에이전트가 필요합니다.")
    private String userAgent;

    @Schema(description = "클라이언트 IP 주소")
    @NotBlank(message = "클라이언트 IP가 필요합니다.")
    private String ip;
}
