package com.material.common.parser;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class CategoryParser {
    public static String buildCategoryPipe(String c1, String c2, String c3) {
        return Stream.of(parseCategory(c1), parseCategory(c2), parseCategory(c3))
                .filter(s -> s != null && !s.isBlank())   // null / 공백 제거
                .collect(Collectors.joining(" | "));
    }

    // category 한 덩어리 파싱: top-level comma로 나누고, 각 토큰을 normalize
    public static String parseCategory(String raw) {
        if (raw == null) return "";
        String s = raw.trim();
        if (s.isEmpty()) return "";

        List<String> tokens = splitTopLevelByCommaRespectBraces(s);

        List<String> normalized = new ArrayList<>();
        for (String tok : tokens) {
            String v = normalizeToken(tok);
            if (!v.isEmpty()) normalized.add(v);
        }

        return String.join(",", normalized);
    }

    // 중괄호 { } 내부의 콤마는 무시하고, 바깥 콤마로만 split
    private static List<String> splitTopLevelByCommaRespectBraces(String s) {
        List<String> out = new ArrayList<>();
        StringBuilder cur = new StringBuilder();

        int braceDepth = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);

            if (ch == '{') braceDepth++;
            if (ch == '}') braceDepth = Math.max(0, braceDepth - 1);

            if (ch == ',' && braceDepth == 0) {
                out.add(cur.toString().trim());
                cur.setLength(0);
                continue;
            }
            cur.append(ch);
        }

        String last = cur.toString().trim();
        if (!last.isEmpty()) out.add(last);
        return out;
    }

    // 토큰 정규화:
    // - {a,b,c} -> a
    // - {a} -> a
    // - a -> a
    private static String normalizeToken(String token) {
        if (token == null) return "";
        String t = token.trim();
        if (t.isEmpty()) return "";

        StringBuilder result = new StringBuilder();
        int i = 0;

        while (i < t.length()) {

            // 중괄호 시작
            if (t.charAt(i) == '{') {

                int depth = 0;
                int start = i;
                int end = -1;

                // 짝 맞는 } 찾기 (중첩 대응)
                for (int j = i; j < t.length(); j++) {
                    if (t.charAt(j) == '{') depth++;
                    else if (t.charAt(j) == '}') {
                        depth--;
                        if (depth == 0) {
                            end = j;
                            break;
                        }
                    }
                }

                // 닫는 괄호 못 찾으면 그냥 남은 문자열 추가
                if (end == -1) {
                    result.append(t.substring(i));
                    break;
                }

                // { ... } 내부 추출
                String inner = t.substring(start + 1, end).trim();

                if (!inner.isEmpty()) {
                    int commaIdx = inner.indexOf(',');
                    String first = (commaIdx >= 0)
                            ? inner.substring(0, commaIdx).trim()
                            : inner;

                    result.append(first);
                }

                i = end + 1; // } 다음으로 이동
            }

            // 일반 문자
            else {
                result.append(t.charAt(i));
                i++;
            }
        }

        return result.toString().trim();
    }
}
