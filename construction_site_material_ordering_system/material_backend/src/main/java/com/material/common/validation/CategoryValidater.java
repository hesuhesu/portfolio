package com.material.common.validation;

/**
 * 카테고리 중괄호 문법 검증.
 * <ul>
 *   <li>동일 필드에 {@code {유사어1, 유사어2}} 그룹 여러 개 허용 (예: {@code {NYLON, 나일론}, NUT, {STS, SUS}})</li>
 *   <li>중첩 {@code {{...}}}·짝 없는 괄호는 거부</li>
 * </ul>
 */
public class CategoryValidater {

    public static boolean validate(String input) {
        if (input == null || input.isBlank()) {
            return true;
        }

        int depth = 0;
        for (int i = 0; i < input.length(); i++) {
            char ch = input.charAt(i);
            if (ch == '{') {
                depth++;
                // 중괄호 안에 또 { 가 오면 중첩 — 문법 오류
                if (depth > 1) {
                    return false;
                }
            } else if (ch == '}') {
                depth--;
                // 닫는 괄호가 먼저 나오면 문법 오류
                if (depth < 0) {
                    return false;
                }
            }
        }

        // 열린 채로 끝나면 문법 오류
        return depth == 0;
    }
}
