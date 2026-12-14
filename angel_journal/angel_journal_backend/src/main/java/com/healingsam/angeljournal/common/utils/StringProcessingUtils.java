package com.healingsam.angeljournal.common.utils;

import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Arrays;
import java.util.Optional;
import java.util.regex.Pattern;
import lombok.Data;

public class StringProcessingUtils {

    private static final Pattern TEMPLATE_PATTERN = Pattern.compile("\\{\\{(.*?)\\}\\}");

    public static String getOrdersExplain(String status) {
        if (status.equals("1")) {
            return "주문완료";
        } else if (status.equals("2")) {
            return "입고완료";
        } else {
            return "주문취소";
        }
    }

    public static String getStackTraceAsString(Exception e) {
        StringWriter sw = new StringWriter();
        PrintWriter pw = new PrintWriter(sw);
        e.printStackTrace(pw);
        return sw.toString();
    }

    /**
     * 공백 문자 이거나 null 인치 체크
     *
     * @param str
     * @return 공백이거나 null 이면 true, 아니면 false
     */
    public static boolean isBlankOrNull(String str) {
        return str == null || str.trim().isBlank();
    }

    public static boolean isBlankOrNull(Optional<String> str) {
        return str.isEmpty() || str.get().trim().isEmpty();
    }

    /**
     * 구분자로 연결된 문자열 안에 특정 값이 포함되어 있는지 검사합니다.
     *
     * @param source    구분자로 연결된 문자열 (예: "A,B,C")
     * @param target    찾을 문자열 (예: "A")
     * @param delimiter 구분자 (예: ",")
     * @return 포함되어 있으면 true, 아니면 false
     */
    public static boolean containsValue(String source, String target, String delimiter) {
        if (source == null || target == null || delimiter == null) {
            return false;
        }

        return Arrays.stream(source.split(Pattern.quote(delimiter))) // 구분자 안전하게 처리
            .map(String::trim)                              // 공백 제거
            .anyMatch(target::equals);                      // 정확히 일치하는지 비교
    }

    /**
     * 이름 마스킹 처리 - 1자: 그대로 표시 - 2자: 첫자 + "*" (예: 김철 → 김*) - 3자 이상: 첫자 + "*" 반복 + 끝자 (예: 홍길동 → 홍*동)
     *
     * @param name 마스킹할 이름
     * @return 마스킹된 이름
     */
    public static String maskName(String name) {
        return maskString(name);
    }

    /**
     * ID 마스킹 처리 - 1자: 그대로 표시 - 2자: 첫자 + "*" (예: ab → a*) - 3자 이상: 첫자 + "*" 반복 + 끝자 (예: user123 →
     * u****3)
     *
     * @param id 마스킹할 ID
     * @return 마스킹된 ID
     */
    public static String maskId(String id) {
        return maskString(id);
    }

    /**
     * 개인정보 마스킹 적용 여부 판단 - 슈퍼관리자 (authLevel = "S"): 마스킹 안 함 - 관리자 (authLevel = "A"): 마스킹 안 함 - 본인 작성
     * 콘텐츠 (isMine = true): 마스킹 안 함 - 그 외: 마스킹 적용
     *
     * @param ao     현재 인증 정보
     * @param isMine 본인 작성 여부
     * @return true이면 마스킹 필요, false이면 마스킹 불필요
     */
    public static boolean shouldMaskForPrivacy(AuthenticationObject ao, Boolean isMine) {
        // OWNER/ADMIN이면 마스킹 안 함
        if (ao != null && ao.getMember() != null) {
//            String authLevel = ao.getMember().getAuthLevel();
//            if ("S".equals(authLevel) || "A".equals(authLevel)) {
//                return false;
//            }

            String adminYn = ao.getMember().getAdminYn();
            if ("Y".equals(adminYn)) {
                return false;
            }
        }

        // 본인 작성이면 마스킹 안 함
        if (Boolean.TRUE.equals(isMine)) {
            return false;
        }

        // 그 외 마스킹 적용
        return true;
    }

    /**
     * 문자열 마스킹 처리 (공통 로직) - null 또는 빈 문자열: 그대로 반환 - 1자: 그대로 표시 - 2자: 첫자 + "*" - 3자 이상: 첫자 + "*" *
     * (중간 글자 수) + 끝자
     *
     * @param str 마스킹할 문자열
     * @return 마스킹된 문자열
     */
    private static String maskString(String str) {
        if (str == null || str.isEmpty()) {
            return str;
        }

        int length = str.length();

        if (length == 1) {
            return str;
        }

        if (length == 2) {
            return str.charAt(0) + "*";
        }

        // 3자 이상
        StringBuilder masked = new StringBuilder();
        masked.append(str.charAt(0));
        for (int i = 1; i < length - 1; i++) {
            masked.append("*");
        }
        masked.append(str.charAt(length - 1));

        return masked.toString();
    }

    /**
     * 문자열을 유니코드로 변환합니다. icodekorea SMS 발송 시 한글은 반드시 유니코드로 변환해야 합니다.
     * <p>
     * 변환 규칙: - 한글 문자(가~힣): \\uXXXX 형태로 변환 - ASCII 문자: 그대로 유지 - 특수문자: 그대로 유지
     * <p>
     * 예시: "안녕" → "\\uC548\\uB155" "Hello 123" → "Hello 123" "[인증]" → "[\\uC778\\uC99D]"
     *
     * @param text 원본 문자열
     * @return 유니코드로 변환된 문자열
     */
    public static String toUnicodeString(String text) {
        if (text == null || text.isEmpty()) {
            return text;
        }

        StringBuilder result = new StringBuilder();

        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            int code = (int) ch;

            // 한글 판정: 가(0xAC00=44032) ~ 힣(0xD7A3=55203)
            if ((0xAC00 <= code && code <= 0xD7A3) ||
                // 초성 (자모): ㄱ(0x1100=4352) ~ ㅣ(0x11C2=4546)
                (0x1100 <= code && code <= 0x11C2) ||
                // 중성 (자모): ㅏ(0x1161=4449) ~ ㅣ(0x11C2=4546)
                (0x1161 <= code && code <= 0x11C2)) {

                result.append("\\").append("u").append(String.format("%04x", code));
            } else {
                // ASCII 및 기타 문자는 그대로 유지
                result.append(ch);
            }
        }

        return result.toString();
    }

    /**
     * N개의 공간에 text를 가운데 정렬한 문자열을 반환합니다.
     *
     * @param text  가운데 정렬 할 문자열
     * @param width 공간 N의 사이즈
     * @return 정렬 문자열
     */
    public static String center(String text, int width) {
        if (text == null || width <= text.length()) {
            return text;
        }

        int padding = width - text.length();
        int padStart = padding / 2;
        int padEnd = padding - padStart;

        return " ".repeat(padStart) + text + " ".repeat(padEnd);
    }

    public static boolean isKoreanInitial(String s) {
        if (s == null || s.length() != 1) {
            return false;
        }
        char ch = s.charAt(0);
        return ch >= 'ㄱ' && ch <= 'ㅎ';
    }

    @Data
    public static class HangulRange {
        public final String start;
        public final String end;

        public HangulRange(String start, String end) {
            this.start = start;
            this.end = end;
        }
    }

    public static HangulRange getHangulRange(String keyword) {
        if (keyword == null || keyword.length() != 1) {
            return null;
        }

        char ch = keyword.charAt(0);

        switch (ch) {
            case 'ㄱ': return new HangulRange("가", "나");
            case 'ㄴ': return new HangulRange("나", "다");
            case 'ㄷ': return new HangulRange("다", "라");
            case 'ㄹ': return new HangulRange("라", "마");
            case 'ㅁ': return new HangulRange("마", "바");
            case 'ㅂ': return new HangulRange("바", "사");
            case 'ㅅ': return new HangulRange("사", "아");
            case 'ㅇ': return new HangulRange("아", "자");
            case 'ㅈ': return new HangulRange("자", "차");
            case 'ㅊ': return new HangulRange("차", "카");
            case 'ㅋ': return new HangulRange("카", "타");
            case 'ㅌ': return new HangulRange("타", "파");
            case 'ㅍ': return new HangulRange("파", "하");
            case 'ㅎ': return new HangulRange("하", "힣");
            default:   return null;
        }
    }

    public static String getNullableValue(String string) {
        string = string.trim();
        if (string.isEmpty()) {
            return null;
        }
        return string.trim();
    }

    public static String getBeforeLastKeyword(String str,String keyword) {
        if (str == null || str.isEmpty() || keyword == null || keyword.isEmpty()) {
            return null;
        }

    int idx = str.lastIndexOf(keyword);
    return (idx != -1) ? str.substring(0, idx) : str;
}
}
