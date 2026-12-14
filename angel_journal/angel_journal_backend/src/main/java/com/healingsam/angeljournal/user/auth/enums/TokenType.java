package com.healingsam.angeljournal.user.auth.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TokenType {
    ACCESS("access token", "액세스 토큰"), REFRESH("refresh token", "리프레시 토큰");

    private final String eng;
    private final String kor;
}
