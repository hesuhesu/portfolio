package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * SMS 인증 정보 도메인
 */
@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "SMS 인증 정보")
public class SmsVerification {

    @Schema(description = "PK")
    private Integer oid;

    @Schema(description = "휴대폰번호 (AES 암호화)")
    private String phoneNumber;

    @Schema(description = "인증번호 (AES 암호화)")
    private String code;

    @Schema(description = "만료 시간")
    private LocalDateTime expireDt;

    @Schema(description = "인증 여부 (N: 미인증, Y: 인증 완료)")
    private Character verifiedYn;

    @Schema(description = "인증 완료 시간")
    private LocalDateTime verifiedDt;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}
