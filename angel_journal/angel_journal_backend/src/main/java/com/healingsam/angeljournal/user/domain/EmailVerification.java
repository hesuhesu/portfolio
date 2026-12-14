package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class EmailVerification {
    private Integer oid;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "인증번호(암호화)")
    private String code;

    @Schema(description = "만료 시간")
    private LocalDateTime expireDt;

    @Schema(description = "인증 여부(N: 미인증, Y: 인증 완료)")
    private Character verifiedYn;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "인증 완료 시간")
    private LocalDateTime verifiedDt;

}