package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class LoginLog {
    private Integer idx;

    private String memberId;

    private LocalDateTime loginDt;

    private String loginIp;

    private String loginType;

    private String loginResult;

    @Schema(description = "국가 코드 oid (commcode)")
    private Integer countryCode;

    @Schema(description = "브라우저 정보 코드 oid (commcode)")
    private Integer browserCode;

    @Schema(description = "지역 코드 oid (commcode")
    private Integer regionCode;
}