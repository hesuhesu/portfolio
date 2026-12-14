package com.ctl.auth.support;

import org.springframework.stereotype.Component;

import java.security.SecureRandom;

/** 6자리 숫자 인증번호 생성 */
@Component
public class VerificationCodeGenerator {

    private static final int CODE_LENGTH = 6;
    private static final SecureRandom RANDOM = new SecureRandom();

    public String generate() {
        int bound = (int) Math.pow(10, CODE_LENGTH);
        int floor = bound / 10;
        int value = floor + RANDOM.nextInt(bound - floor);
        return String.valueOf(value);
    }
}
