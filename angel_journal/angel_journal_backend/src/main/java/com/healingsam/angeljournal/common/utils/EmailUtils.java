package com.healingsam.angeljournal.common.utils;

import java.security.SecureRandom;

public class EmailUtils {

    private static final SecureRandom secureRandom = new SecureRandom();

    /**
     * 6자리 이메일 인증 코드(ex. 121212) 생성
     * @return 인증 코드
     */
    public static String generateCode() {
        int number = secureRandom.nextInt(1_000_000); // 0 ~ 999999
        return String.format("%06d", number);
    }
}
