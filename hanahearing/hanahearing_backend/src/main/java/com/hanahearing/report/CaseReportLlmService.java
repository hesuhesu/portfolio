package com.hanahearing.report;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Slf4j
@Service
@RequiredArgsConstructor
public class CaseReportLlmService {
    private static final String DEFAULT_PROVIDER = "gemini";
    private static final String DEFAULT_MODEL = "gemini-3.5-flash";
    private static final String DEFAULT_OPENAI_MODEL = "gpt-4.1";
    private static final String DEFAULT_CLAUDE_MODEL = "claude-sonnet-4-6";
    private static final String CLAUDE_BASE_URL = "https://api.anthropic.com";
    private static final String CLAUDE_MESSAGES_PATH = "/v1/messages";
    private static final String ANTHROPIC_VERSION = "2023-06-01";
    private static final long DEFAULT_CLAUDE_READ_TIMEOUT_MS = 300_000L;
    private static final String GEMINI_BASE_URL = "https://generativelanguage.googleapis.com";
    private static final String OPENAI_BASE_URL = "https://api.openai.com";
    private static final int MAX_OUTPUT_TOKENS = 12000;
    private static final int GEMINI_MAX_RETRIES = 3;
    private static final long GEMINI_RETRY_BASE_DELAY_MS = 700L;

    private final AudiogramSummaryService audiogramSummaryService;
    private final CaseReportPromptBuilder caseReportPromptBuilder;
    private final ObjectMapper objectMapper;
    private final WebClient.Builder webClientBuilder;

    @Value("${consultation.cap.gemini-api-key:}")
    private String apiKey;

    @Value("${consultation.cap.gemini-model:" + DEFAULT_MODEL + "}")
    private String model;

    @Value("${consultation.cap.llm-provider:" + DEFAULT_PROVIDER + "}")
    private String llmProvider;

    @Value("${consultation.cap.openai-api-key:}")
    private String openAiApiKey;

    @Value("${consultation.cap.openai-model:" + DEFAULT_OPENAI_MODEL + "}")
    private String openAiModel;

    @Value("${consultation.cap.claude-api-key:}")
    private String claudeApiKey;

    @Value("${consultation.cap.claude-model:" + DEFAULT_CLAUDE_MODEL + "}")
    private String claudeModel;

    @Value("${consultation.cap.claude-read-timeout-ms:" + DEFAULT_CLAUDE_READ_TIMEOUT_MS + "}")
    private long claudeReadTimeoutMs;

    public String generateCaseReport(CaseReportGenerateRequest request, String providerOverride) {
        String resolvedProvider = resolveCaseReportProvider(providerOverride);
        if ("openai".equals(resolvedProvider)) {
            if (openAiApiKey == null || openAiApiKey.isBlank()) {
                throw new IllegalStateException("OpenAI API Key가 설정되지 않았습니다.");
            }
        } else if ("claude".equals(resolvedProvider)) {
            if (claudeApiKey == null || claudeApiKey.isBlank()) {
                throw new IllegalStateException("Claude API Key가 설정되지 않았습니다.");
            }
        } else if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException("Gemini API Key가 설정되지 않았습니다.");
        }

        AudiogramSummary summary = audiogramSummaryService.summarize(request.getAudiogram());

        String systemPrompt = caseReportPromptBuilder.loadSystemPrompt();
        String userPrompt = caseReportPromptBuilder.buildUserPrompt(request, summary);

        String targetModel = (model == null || model.isBlank()) ? DEFAULT_MODEL : model;
        String targetOpenAiModel = (openAiModel == null || openAiModel.isBlank()) ? DEFAULT_OPENAI_MODEL : openAiModel;
        String targetClaudeModel = (claudeModel == null || claudeModel.isBlank()) ? DEFAULT_CLAUDE_MODEL : claudeModel;

        WebClient geminiWebClient = webClientBuilder
                .baseUrl(GEMINI_BASE_URL)
                .build();
        WebClient openAiWebClient = webClientBuilder
                .baseUrl(OPENAI_BASE_URL)
                .build();
        WebClient claudeWebClient = webClientBuilder
                .baseUrl(CLAUDE_BASE_URL)
                .build();

        try {
            if ("openai".equals(resolvedProvider)) {
                log.info("[case-report] LLM 생성 provider=openai model={}", targetOpenAiModel);
                return callOpenAiWithRetry(openAiWebClient, targetOpenAiModel, systemPrompt, userPrompt).trim();
            }
            if ("claude".equals(resolvedProvider)) {
                log.info("[case-report] LLM 생성 provider=claude model={}", targetClaudeModel);
                return callClaudeWithRetry(claudeWebClient, targetClaudeModel, systemPrompt, userPrompt).trim();
            }
            log.info("[case-report] LLM 생성 provider=gemini model={}", targetModel);
            GeminiResult first = callGeminiWithRetry(geminiWebClient, targetModel, systemPrompt, userPrompt);
            String content = first.content();
            if (content.isBlank()) {
                log.warn("Gemini 응답 content 비어있음.");
                throw new IllegalStateException("LLM 응답 형식이 올바르지 않습니다.");
            }
            if ("MAX_TOKENS".equalsIgnoreCase(first.finishReason())) {
                log.warn("케이스 리포트가 토큰 제한으로 잘렸을 수 있습니다. model={}, maxOutputTokens={}", targetModel, MAX_OUTPUT_TOKENS);
                String continuePrompt = """
                        아래는 방금 작성한 보고서의 앞부분입니다.
                        이미 작성된 문장을 반복하지 말고, 이어지는 내용만 완성하세요.

                        [이미 작성된 앞부분]
                        %s

                        [요청]
                        남은 내용을 같은 형식으로 이어서 작성.
                        """.formatted(content);
                GeminiResult second = callGeminiWithRetry(geminiWebClient, targetModel, systemPrompt, continuePrompt);
                if (!second.content().isBlank()) {
                    content = content.trim() + "\n" + second.content().trim();
                }
            }

            return content.trim();
        } catch (CommonException e) {
            throw e;
        } catch (Exception e) {
            log.error("케이스 리포트 생성 중 Gemini 호출 실패", e);
            throw new IllegalStateException("케이스 리포트 생성에 실패했습니다.", e);
        }
    }

    private GeminiResult callGeminiWithRetry(WebClient geminiWebClient, String targetModel, String systemPrompt, String userPrompt) throws Exception {
        for (int attempt = 1; attempt <= GEMINI_MAX_RETRIES; attempt++) {
            try {
                return callGemini(geminiWebClient, targetModel, systemPrompt, userPrompt);
            } catch (WebClientResponseException e) {
                if (!isRetryableGeminiStatus(e)) {
                    throw e;
                }
                if (attempt == GEMINI_MAX_RETRIES) {
                    log.warn("케이스 리포트 Gemini 재시도 한도 초과. model={}, status={}, attempts={}",
                            targetModel, e.getStatusCode(), GEMINI_MAX_RETRIES);
                    throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
                }
                long baseDelay = GEMINI_RETRY_BASE_DELAY_MS * (1L << (attempt - 1));
                long jitter = ThreadLocalRandom.current().nextLong(150L, 451L);
                long delay = baseDelay + jitter;
                log.warn("케이스 리포트 Gemini 재시도. model={}, status={}, attempt={}/{}, delayMs={}",
                        targetModel, e.getStatusCode(), attempt, GEMINI_MAX_RETRIES, delay);
                try {
                    Thread.sleep(delay);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    throw new CommonException(ExceptionCode.INVALID_REQUEST, "요청 처리 중 인터럽트가 발생했습니다.");
                }
            }
        }
        throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
    }

    private GeminiResult callGemini(WebClient geminiWebClient, String targetModel, String systemPrompt, String userPrompt) throws Exception {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("systemInstruction", Map.of(
                "parts", List.of(
                        Map.of("text", systemPrompt)
                )
        ));
        body.put("contents", List.of(
                Map.of(
                        "role", "user",
                        "parts", List.of(
                                Map.of("text", userPrompt)
                        )
                )
        ));
        body.put("generationConfig", Map.of(
                "temperature", 0.2,
                "maxOutputTokens", MAX_OUTPUT_TOKENS,
                "responseMimeType", "text/plain"
        ));

        String json = geminiWebClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/v1beta/models/{model}:generateContent")
                        .queryParam("key", apiKey.trim())
                        .build(targetModel))
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(body)
                .retrieve()
                .bodyToMono(String.class)
                .block(Duration.ofMinutes(5));

        if (json == null || json.isBlank()) {
            throw new IllegalStateException("LLM 응답이 비어 있습니다.");
        }

        JsonNode root = objectMapper.readTree(json);
        JsonNode candidate = root.path("candidates").path(0);
        String finishReason = candidate.path("finishReason").asText("");
        String content = extractAllPartsText(candidate.path("content").path("parts"));
        return new GeminiResult(content, finishReason);
    }

    private String callOpenAiWithRetry(WebClient openAiWebClient, String targetModel, String systemPrompt, String userPrompt) throws Exception {
        for (int attempt = 1; attempt <= GEMINI_MAX_RETRIES; attempt++) {
            try {
                Map<String, Object> body = new LinkedHashMap<>();
                body.put("model", targetModel);
                body.put("temperature", 0.2);
                body.put("messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", userPrompt)
                ));

                String json = openAiWebClient.post()
                        .uri("/v1/chat/completions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .headers(headers -> headers.setBearerAuth(openAiApiKey.trim()))
                        .bodyValue(body)
                        .retrieve()
                        .bodyToMono(String.class)
                        .block(Duration.ofMinutes(5));

                if (json == null || json.isBlank()) {
                    throw new IllegalStateException("LLM 응답이 비어 있습니다.");
                }
                JsonNode root = objectMapper.readTree(json);
                String content = root.path("choices").path(0).path("message").path("content").asText("");
                if (content.isBlank()) {
                    throw new IllegalStateException("LLM 응답 형식이 올바르지 않습니다.");
                }
                return content;
            } catch (WebClientResponseException e) {
                if (!isRetryableOpenAiStatus(e)) {
                    throw e;
                }
                if (attempt == GEMINI_MAX_RETRIES) {
                    throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
                }
                long baseDelay = GEMINI_RETRY_BASE_DELAY_MS * (1L << (attempt - 1));
                long jitter = ThreadLocalRandom.current().nextLong(150L, 451L);
                long delay = baseDelay + jitter;
                Thread.sleep(delay);
            }
        }
        throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
    }

    private String callClaudeWithRetry(WebClient claudeWebClient, String targetModel, String systemPrompt, String userPrompt) throws Exception {
        for (int attempt = 1; attempt <= GEMINI_MAX_RETRIES; attempt++) {
            try {
                Map<String, Object> body = new LinkedHashMap<>();
                body.put("model", targetModel);
                body.put("max_tokens", MAX_OUTPUT_TOKENS);
                body.put("temperature", 0.2);
                body.put("system", systemPrompt);
                body.put("messages", List.of(Map.of("role", "user", "content", userPrompt)));

                String json = claudeWebClient.post()
                        .uri(CLAUDE_MESSAGES_PATH)
                        .contentType(MediaType.APPLICATION_JSON)
                        .headers(headers -> {
                            headers.set("x-api-key", claudeApiKey.trim());
                            headers.set("anthropic-version", ANTHROPIC_VERSION);
                        })
                        .bodyValue(body)
                        .retrieve()
                        .bodyToMono(String.class)
                        .block(Duration.ofMillis(claudeReadTimeoutMs));

                if (json == null || json.isBlank()) {
                    throw new IllegalStateException("LLM 응답이 비어 있습니다.");
                }
                JsonNode root = objectMapper.readTree(json);
                String content = root.path("content").path(0).path("text").asText("");
                if (content.isBlank()) {
                    throw new IllegalStateException("LLM 응답 형식이 올바르지 않습니다.");
                }
                return content;
            } catch (WebClientResponseException e) {
                if (!isRetryableOpenAiStatus(e)) {
                    throw e;
                }
                if (attempt == GEMINI_MAX_RETRIES) {
                    throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
                }
                long baseDelay = GEMINI_RETRY_BASE_DELAY_MS * (1L << (attempt - 1));
                long jitter = ThreadLocalRandom.current().nextLong(150L, 451L);
                long delay = baseDelay + jitter;
                Thread.sleep(delay);
            }
        }
        throw new CommonException(ExceptionCode.INVALID_REQUEST, "호출 횟수가 너무 많습니다. 잠시 후 재시도해주세요.");
    }

    private record GeminiResult(String content, String finishReason) {
    }

    private static boolean isRetryableGeminiStatus(WebClientResponseException e) {
        int status = e.getStatusCode().value();
        return status == 429 || status == 503 || status == 504;
    }

    private static boolean isRetryableOpenAiStatus(WebClientResponseException e) {
        int status = e.getStatusCode().value();
        return status == 429 || status == 500 || status == 502 || status == 503 || status == 504;
    }

    private String resolveCaseReportProvider(String providerOverride) {
        String provider = (providerOverride == null || providerOverride.isBlank())
                ? llmProvider
                : providerOverride;
        if (provider == null || provider.isBlank()) {
            return "gemini";
        }
        String normalized = provider.trim();
        if ("openai".equalsIgnoreCase(normalized)) {
            return "openai";
        }
        if ("claude".equalsIgnoreCase(normalized)) {
            return "claude";
        }
        return "gemini";
    }

    private static String extractAllPartsText(JsonNode partsNode) {
        if (partsNode == null || !partsNode.isArray()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (JsonNode part : partsNode) {
            String text = part.path("text").asText("");
            if (text.isBlank()) {
                continue;
            }
            if (sb.length() > 0) {
                sb.append('\n');
            }
            sb.append(text);
        }
        return sb.toString();
    }
}
