package com.healingsam.angeljournal.user.authentication.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class LoginResponse {

    @Schema(description = "access 토큰")
    private String accessToken;

    @Schema(description = "refresh 토큰")
    private String refreshToken;
}
