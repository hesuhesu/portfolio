package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
@Schema(description = "약관 동의 요청 (프론트엔드 전자서명)")
public class TermsAgreeRequest {

    @NotBlank
    @Schema(description = "RSA 서명값 (hex)", example = "a3f2b1c...")
    private String signature;

    @NotBlank
    @Schema(description = "RSA 공개키 (PEM)", example = "-----BEGIN PUBLIC KEY-----...")
    private String publicKey;

    @NotBlank
    @Schema(description = "동의 데이터 JSON의 SHA-256 해시 (hex)", example = "6a3f5c8d...")
    private String agreementTextHash;

    @NotBlank
    @Schema(description = "동의 시각 (ISO 8601)", example = "2025-01-25T10:30:00.123")
    private String agreedAt;

    @NotBlank
    @Schema(description = "User-Agent", example = "Mozilla/5.0...")
    private String userAgent;

    @NotBlank
    @Schema(description = "클라이언트 IP (서버에서 조회한 값)", example = "192.168.0.1")
    private String ip;
}
