package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserTermsAgreement {
    @Schema(description = "사용자 ID")
    private Integer userId;

    @Schema(description = "약관 ID")
    private Integer termsId;

    @Schema(description = "동의 일시")
    private LocalDateTime agreedAt;

    @Schema(description = "이용약관 동의 여부")
    private Boolean agreed;

    @Schema(description = "RSA 서명 데이터")
    private String sign;

    @Schema(description = "RSA 서명 검증용 공개키")
    private String publicKey;

    @Schema(description = "약관 동의 JSON 데이터의 SHA256 해시값")
    private String agreementTextHash;

    @Schema(description = "클라이언트 IP 주소")
    private String ip;

    @Schema(description = "User-Agent")
    private String userAgent;

    @Schema(description = "약관 버전")
    private String termsVersion;
}
