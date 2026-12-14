package com.straumann.user.auth.util;

import java.security.SecureRandom;

public class Generator {

    private static final SecureRandom random = new SecureRandom();

    public static String generateAuthCode() {
        int number = 1000 + random.nextInt(9000);
        return String.valueOf(number);
    }

    public static String generatePassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder sb = new StringBuilder();

        for (int i = 0; i < 10; i++) {
            int index = random.nextInt(chars.length());
            sb.append(chars.charAt(index));
        }

        return sb.toString();
    }
}
