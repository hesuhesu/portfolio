package com.ctl.auth.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 서비스 내부 — access + refresh 쌍 (refresh는 httpOnly 쿠키로만 전달) */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TokenRefreshRes {

    private String accessToken;

    @JsonIgnore
    private String refreshToken;
}
