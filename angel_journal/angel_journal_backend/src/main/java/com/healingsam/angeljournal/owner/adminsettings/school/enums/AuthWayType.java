package com.healingsam.angeljournal.owner.adminsettings.school.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/**
 * 인증 방식 유형
 * - EMAIL: 이메일 인증만 사용
 * - SMS: SMS 인증만 사용
 * - EMAIL_SMS: 이메일과 SMS 모두 사용 (DB값: "EMAIL|SMS")
 *   (SMS|EMAIL, EMAIL|SMS 순서 상관없이 정규화됨)
 */
@Getter
@RequiredArgsConstructor
public enum AuthWayType {

    EMAIL("EMAIL", "이메일 인증"),
    SMS("SMS", "SMS 인증"),
    EMAIL_SMS("EMAIL|SMS", "이메일/SMS 인증");

    public final String value;
    public final String description;

    /**
     * DB 저장값에서 Enum으로 변환 (순서 상관없음)
     * - "EMAIL" → EMAIL
     * - "SMS" → SMS
     * - "EMAIL|SMS", "SMS|EMAIL" → EMAIL_SMS
     * - 공백은 자동 제거됨
     *
     * @param dbValue DB에 저장된 값 또는 사용자 입력값
     * @return 해당하는 AuthWayType, 없으면 null
     */
    public static AuthWayType fromValue(String dbValue) {
        if (dbValue == null || dbValue.isBlank()) {
            return null;
        }

        // 입력값 정규화: 공백 제거, 대문자로 변환
        String normalized = dbValue.trim().toUpperCase();

        // 단일 값 확인
        if ("EMAIL".equals(normalized)) {
            return EMAIL;
        }
        if ("SMS".equals(normalized)) {
            return SMS;
        }

        // 복합값 확인 (순서 상관없음)
        // "EMAIL|SMS" 또는 "SMS|EMAIL" 모두 EMAIL_SMS로 인식
        if (normalized.contains("|")) {
            String[] parts = normalized.split("\\|");
            Set<String> methods = new HashSet<>();
            for (String part : parts) {
                methods.add(part.trim());
            }

            // 이메일과 SMS 모두 포함되면 EMAIL_SMS
            if (methods.size() == 2 && methods.contains("EMAIL") && methods.contains("SMS")) {
                return EMAIL_SMS;
            }
        }

        return null;
    }

    /**
     * Enum을 DB 저장값으로 변환
     * 항상 정규화된 형식("EMAIL|SMS")으로 반환
     *
     * @return DB에 저장할 값 (예: "EMAIL|SMS")
     */
    public String toValue() {
        return this.value;
    }

    /**
     * 사용자 입력값을 정규화된 DB 값으로 변환
     * 순서 상관없이 정규화됨
     *
     * @param userInput 사용자 입력값 (예: "SMS|EMAIL", "EMAIL|SMS")
     * @return 정규화된 DB 값 (예: "EMAIL|SMS")
     */
    public static String normalize(String userInput) {
        AuthWayType type = fromValue(userInput);
        return type != null ? type.toValue() : null;
    }
}
