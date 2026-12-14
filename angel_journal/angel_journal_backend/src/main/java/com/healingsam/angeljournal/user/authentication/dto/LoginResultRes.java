package com.healingsam.angeljournal.user.authentication.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class LoginResultRes {
    private String accessToken;

    private String refreshToken;

    public LoginResultRes(String accessToken, String refreshToken) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
    }
}
