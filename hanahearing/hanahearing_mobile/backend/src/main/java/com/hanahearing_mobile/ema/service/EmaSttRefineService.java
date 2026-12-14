package com.hanahearing_mobile.ema.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing_mobile.ema.stt.MoSttTranscriptRefineGlossaryLoader;
import java.util.List;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

/** EMA 자유기술 STT — Claude Haiku + 보정 사전 직접 호출 (모바일 전용) */
@Service
@Slf4j
public class EmaSttRefineService {

    private static final String DEFAULT_CLAUDE_MODEL = "claude-haiku-4-5";
    private static final String CLAUDE_BASE_URL = "https://api.anthropic.com";
    private static final String CLAUDE_MESSAGES_PATH = "/v1/messages";
    private static final String ANTHROPIC_VERSION = "2023-06-01";
    private static final int MAX_OUTPUT_TOKENS = 8192;

    private static final String SYSTEM_PROMPT = """
            당신은 보청기 상담 STT 전사 교정기입니다.
            사용자 메시지에 포함된 「보청기 상담 STT 보정 사전 (풍부판)」 전문을 정본으로 따르세요.
            사전의 베이스·형식·주의·섹션 [1]~[13] 규칙대로 전사 초안만 교정하세요.
            원문에 없는 내용을 추가하지 마세요. 교정된 전사문만 plain text로 출력하세요.
            """;

    @Qualifier("claudeRestTemplate")
    private final RestTemplate claudeRestTemplate;
    private final ObjectMapper objectMapper;
    private final MoSttTranscriptRefineGlossaryLoader glossaryLoader;

    public EmaSttRefineService(
            @Qualifier("claudeRestTemplate") RestTemplate claudeRestTemplate,
            ObjectMapper objectMapper,
            MoSttTranscriptRefineGlossaryLoader glossaryLoader) {
        this.claudeRestTemplate = claudeRestTemplate;
        this.objectMapper = objectMapper;
        this.glossaryLoader = glossaryLoader;
    }

    @Value("${ema.stt.refine.enabled:true}")
    private boolean refineEnabled;

    @Value("${ema.stt.refine.claude-api-key:}")
    private String claudeApiKey;

    @Value("${ema.stt.refine.claude-model:" + DEFAULT_CLAUDE_MODEL + "}")
    private String claudeModel;

    @Value("${ema.stt.refine.max-transcript-chars:48000}")
    private int maxTranscriptChars;

    /** STT 초안을 Claude Haiku + 보정 사전으로 교정 — 실패 시 입력 그대로 반환 */
    public String refineTranscript(String transcript) {
        String trimmed = normalizeInput(transcript);
        if (trimmed.isEmpty()) {
            return "";
        }
        if (!refineEnabled) {
            log.info("[ema-stt-refine] disabled — returning input as-is");
            return trimmed;
        }
        if (trimmed.length() > maxTranscriptChars) {
            log.warn("[ema-stt-refine] input too long ({} chars) — returning as-is", trimmed.length());
            return trimmed;
        }

        String apiKey = resolveClaudeApiKey();
        if (!StringUtils.hasText(apiKey)) {
            log.warn("[ema-stt-refine] Claude API key missing — returning input as-is");
            return trimmed;
        }

        String model = StringUtils.hasText(claudeModel)
                ? claudeModel.trim()
                : DEFAULT_CLAUDE_MODEL;
        String glossary = glossaryLoader.loadGlossary();
        if (!StringUtils.hasText(glossary)) {
            log.warn("[ema-stt-refine] glossary empty — refining without dictionary");
        }

        log.info("[ema-stt-refine] Haiku 보정 시작 model={} inputChars={}",
                model, trimmed.length());

        Map<String, Object> body = Map.of(
                "model", model,
                "max_tokens", MAX_OUTPUT_TOKENS,
                "temperature", 0.0,
                "system", SYSTEM_PROMPT,
                "messages", List.of(Map.of(
                        "role", "user",
                        "content", buildUserPrompt(trimmed, glossary))));

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-api-key", apiKey);
            headers.set("anthropic-version", ANTHROPIC_VERSION);

            ResponseEntity<String> response = claudeRestTemplate.exchange(
                    CLAUDE_BASE_URL + CLAUDE_MESSAGES_PATH,
                    HttpMethod.POST,
                    new HttpEntity<>(body, headers),
                    String.class);

            String refined = extractClaudeText(response.getBody());
            if (!StringUtils.hasText(refined)) {
                log.warn("[ema-stt-refine] empty response — returning input as-is");
                return trimmed;
            }

            log.info("[ema-stt-refine] Haiku 보정 완료 outputChars={}", refined.length());
            return refined.trim();
        } catch (RestClientException ex) {
            log.warn("[ema-stt-refine] Claude API call failed — returning input as-is", ex);
            return trimmed;
        } catch (Exception ex) {
            log.warn("[ema-stt-refine] refine failed — returning input as-is", ex);
            return trimmed;
        }
    }

    private String resolveClaudeApiKey() {
        if (StringUtils.hasText(claudeApiKey)) {
            return claudeApiKey.trim();
        }
        return null;
    }

    private static String normalizeInput(String transcript) {
        if (transcript == null) {
            return "";
        }
        return transcript.trim();
    }

    private String buildUserPrompt(String transcript, String glossary) {
        StringBuilder sb = new StringBuilder();
        if (StringUtils.hasText(glossary)) {
            sb.append(glossary.trim()).append("\n\n");
        }
        sb.append("[전사 초안]\n").append(transcript);
        return sb.toString();
    }

    private String extractClaudeText(String rawJson) throws Exception {
        if (!StringUtils.hasText(rawJson)) {
            return "";
        }
        JsonNode root = objectMapper.readTree(rawJson);
        JsonNode contentNode = root.path("content").path(0).path("text");
        if (contentNode.isMissingNode() || !StringUtils.hasText(contentNode.asText())) {
            return "";
        }
        return stripModelWrapping(contentNode.asText());
    }

    private static String stripModelWrapping(String text) {
        if (text == null) {
            return "";
        }
        String trimmed = text.trim();
        if (trimmed.startsWith("```")) {
            int firstNewline = trimmed.indexOf('\n');
            int lastFence = trimmed.lastIndexOf("```");
            if (firstNewline > 0 && lastFence > firstNewline) {
                return trimmed.substring(firstNewline + 1, lastFence).trim();
            }
        }
        return trimmed;
    }
}
