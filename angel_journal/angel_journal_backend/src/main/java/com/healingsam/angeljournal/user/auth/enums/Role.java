package com.healingsam.angeljournal.user.auth.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum Role {
    OWNER("owner", "최고관리자"),
    ADMIN("admin", "정"), USER("user", "부");

    private final String eng;
    private final String kor;
}
