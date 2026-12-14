package com.ctl.progress.rule.support;

import com.ctl.common.entity.enums.RuleDecisionType;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/** AI 룰 판정 JSON 파싱 */
@Component
@RequiredArgsConstructor
public class RuleAiDecisionParser {

    private static final String FALLBACK_EMPTY = "AI 응답이 비어 있어 판정할 수 없습니다.";
    private static final String FALLBACK_UNPARSEABLE = "AI 응답 형식을 해석할 수 없어 OUT_OF_RANGE로 처리했습니다.";

    private final ObjectMapper objectMapper;

    public RuleDecisionType parseDecision(String aiOutput) {
        ParsedVerdict parsed = parse(aiOutput);
        return parsed.decision();
    }

    public String parseReason(String aiOutput) {
        ParsedVerdict parsed = parse(aiOutput);
        return parsed.reason();
    }

    private ParsedVerdict parse(String aiOutput) {
        if (!StringUtils.hasText(aiOutput)) {
            return unparseable(FALLBACK_EMPTY, null);
        }

        String json = extractJsonObject(aiOutput);
        if (json == null) {
            return unparseable(FALLBACK_UNPARSEABLE, aiOutput);
        }

        try {
            JsonNode node = objectMapper.readTree(json);
            RuleDecisionType decision = resolveDecision(node);
            String reason = resolveReason(node);

            // IN_RANGE는 decision·reason이 모두 유효할 때만 허용
            if (decision == RuleDecisionType.IN_RANGE) {
                if (!StringUtils.hasText(reason)) {
                    return unparseable(FALLBACK_UNPARSEABLE, aiOutput);
                }
                return new ParsedVerdict(RuleDecisionType.IN_RANGE, reason);
            }

            if (StringUtils.hasText(reason)) {
                return new ParsedVerdict(RuleDecisionType.OUT_OF_RANGE, reason);
            }
            return unparseable(FALLBACK_UNPARSEABLE, aiOutput);
        } catch (Exception ex) {
            return unparseable(FALLBACK_UNPARSEABLE, aiOutput);
        }
    }

    private RuleDecisionType resolveDecision(JsonNode node) {
        String decision = firstText(node, "decision", "status", "result");
        if (!StringUtils.hasText(decision)) {
            return RuleDecisionType.OUT_OF_RANGE;
        }
        String normalized = decision.trim().toUpperCase();
        if ("IN_RANGE".equals(normalized) || "MATCH".equals(normalized) || "PASS".equals(normalized)
                || "OK".equals(normalized) || "TRUE".equals(normalized)) {
            return RuleDecisionType.IN_RANGE;
        }
        if ("OUT_OF_RANGE".equals(normalized) || "FAIL".equals(normalized) || "MISMATCH".equals(normalized)
                || "UNDETERMINED".equals(normalized) || "FALSE".equals(normalized)) {
            return RuleDecisionType.OUT_OF_RANGE;
        }
        return RuleDecisionType.OUT_OF_RANGE;
    }

    /** 실제 reason 필드만 반환. 없거나 비어 있으면 null (fallback 생성 금지) */
    private String resolveReason(JsonNode node) {
        String reason = firstText(node, "reason", "message", "summary", "details", "note");
        return StringUtils.hasText(reason) ? reason.trim() : null;
    }

    private ParsedVerdict unparseable(String fallbackMessage, String rawAiOutput) {
        if (StringUtils.hasText(rawAiOutput)) {
            return new ParsedVerdict(
                    RuleDecisionType.OUT_OF_RANGE,
                    fallbackMessage + " " + truncate(rawAiOutput.trim(), 200)
            );
        }
        return new ParsedVerdict(RuleDecisionType.OUT_OF_RANGE, fallbackMessage);
    }

    private String firstText(JsonNode node, String... fields) {
        for (String field : fields) {
            JsonNode value = node.get(field);
            if (value == null || value.isNull()) {
                continue;
            }
            if (value.isTextual() && StringUtils.hasText(value.asText())) {
                return value.asText();
            }
            if (value.isValueNode() && StringUtils.hasText(value.asText())) {
                return value.asText();
            }
        }
        return null;
    }

    /** 응답에서 JSON object 부분만 추출. 없으면 null */
    private String extractJsonObject(String content) {
        String trimmed = stripCodeFence(content.trim());
        try {
            JsonNode node = objectMapper.readTree(trimmed);
            if (node != null && node.isObject()) {
                return trimmed;
            }
        } catch (Exception ignore) {
            // fall through
        }
        int start = trimmed.indexOf('{');
        int end = trimmed.lastIndexOf('}');
        if (start >= 0 && end > start) {
            String candidate = trimmed.substring(start, end + 1);
            try {
                JsonNode node = objectMapper.readTree(candidate);
                if (node != null && node.isObject()) {
                    return candidate;
                }
            } catch (Exception ignore) {
                return null;
            }
        }
        return null;
    }

    private static String stripCodeFence(String content) {
        String trimmed = content.trim();
        if (!trimmed.startsWith("```")) {
            return trimmed;
        }
        int firstNl = trimmed.indexOf('\n');
        if (firstNl < 0) {
            return trimmed;
        }
        String withoutOpen = trimmed.substring(firstNl + 1);
        int fence = withoutOpen.lastIndexOf("```");
        if (fence >= 0) {
            return withoutOpen.substring(0, fence).trim();
        }
        return withoutOpen.trim();
    }

    private static String truncate(String value, int max) {
        if (value == null || value.length() <= max) {
            return value;
        }
        return value.substring(0, max) + "...";
    }

    private record ParsedVerdict(RuleDecisionType decision, String reason) {
    }
}
