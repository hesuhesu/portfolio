package com.healingsam.angeljournal.common.utils;

import java.security.SecureRandom;

/**
 * SMS 관련 유틸리티 클래스
 */
public class SmsUtils {

    private static final SecureRandom secureRandom = new SecureRandom();

    /**
     * 6자리 SMS 인증 코드 생성
     * EmailUtils.generateCode()와 동일한 방식
     *
     * @return 6자리 숫자 문자열 (예: "123456")
     */
    public static String generateCode() {
        int number = secureRandom.nextInt(1_000_000); // 0 ~ 999999
        return String.format("%06d", number);
    }

    /**
     * 전화번호 포맷팅 (하이픈 제거)
     *
     * @param phone 전화번호 (예: "010-1234-5678")
     * @return 하이픈이 제거된 전화번호 (예: "01012345678")
     */
    public static String formatPhoneNumber(String phone) {
        if (phone == null) {
            return null;
        }
        return phone.replaceAll("-", "");
    }

    /**
     * 전화번호 마스킹 (로그 출력용)
     *
     * @param phone 전화번호 (예: "01012345678")
     * @return 마스킹된 전화번호 (예: "010****5678")
     */
    public static String maskPhoneNumber(String phone) {
        if (phone == null || phone.length() < 8) {
            return phone;
        }
        String formatted = formatPhoneNumber(phone);
        int length = formatted.length();
        return formatted.substring(0, 3) + "****" + formatted.substring(length - 4);
    }
}
