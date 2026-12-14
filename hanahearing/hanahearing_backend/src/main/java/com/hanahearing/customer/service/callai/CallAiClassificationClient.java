package com.hanahearing.customer.service.callai;



import com.hanahearing.ai.core.LlmErrorCode;

import com.hanahearing.ai.core.LlmGatewayException;

import com.hanahearing.ai.core.LlmGatewayRouter;

import com.hanahearing.ai.core.LlmProvider;

import com.hanahearing.ai.core.LlmRequestSpec;

import com.hanahearing.ai.core.LlmRetryPolicy;

import com.fasterxml.jackson.databind.JsonNode;

import com.fasterxml.jackson.databind.ObjectMapper;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotRequest;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;

import com.hanahearing.customer.service.callai.config.CallAiProperties;

import com.hanahearing.customer.service.callai.support.CallAiLlmJsonParser;

import java.io.IOException;

import java.nio.charset.StandardCharsets;

import java.util.LinkedHashMap;

import java.util.List;

import java.util.Map;

import jakarta.annotation.PostConstruct;

import lombok.RequiredArgsConstructor;

import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.core.io.ClassPathResource;

import org.springframework.stereotype.Component;

import org.springframework.util.StreamUtils;



/** 통화 전사 분류: Anthropic Claude Messages API(JSON) 호출 */

@Component

@RequiredArgsConstructor

@Slf4j

public class CallAiClassificationClient {

	private static final String DEFAULT_CLAUDE_MODEL = "claude-opus-4-8";
	private static final String CLAUDE_BASE_URL = "https://api.anthropic.com";
	private static final String CLAUDE_MESSAGES_PATH = "/v1/messages";
	private static final int CLAUDE_MAX_OUTPUT_TOKENS = 9000;

	private static final String SYSTEM_RELAXED = """

			출력은 JSON 객체 하나만. 설명 문장·마크다운·코드펜스 금지.

			""";

	private static final String SYSTEM_STRICT = """

			출력은 JSON 객체 하나만. 스키마의 모든 필수 키를 포함한 유효한 JSON이어야 한다.

			설명 문장·마크다운·코드펜스 금지.

			""";



	private final ObjectMapper objectMapper;

	private final LlmGatewayRouter llmGatewayRouter;

	private final CallAiProperties callAiProperties;

	/** consultation.cap.claude-api-key — 통화 AI·CARP·보고서 공용 */
	@Value("${consultation.cap.claude-api-key:}")
	private String claudeApiKey;



	private String instructionBody = "";

	/** 미등록 고객일 때만 추가되는 inquirySheetRow 추출 프롬프트 */

	private String inquirySheetAddendum = "";



	@PostConstruct

	public void loadPrompt() throws IOException {

		ClassPathResource resource = new ClassPathResource("prompt/call-ai-transcript-classification.txt");

		instructionBody = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);

		ClassPathResource addendum = new ClassPathResource("prompt/call-ai-inquiry-sheet-addendum.txt");

		inquirySheetAddendum = StreamUtils.copyToString(addendum.getInputStream(), StandardCharsets.UTF_8);

	}



	public ChatbotResponse classify(ChatbotRequest payload) {

		try {

			return classifyOnce(payload, false);

		} catch (CallAiClassificationException e) {

			// JSON 파싱 실패는 모델 출력 안정화 문제일 가능성이 높아 strict 모드로 1회 재시도한다.

			if (CallAiFailureCodes.INVALID_RESPONSE.equals(e.getFailureCode())) {

				log.warn("[call-ai] Claude 응답 파싱 실패, strict 재시도 requestId={}", payload.getRequestId());

				return classifyOnce(payload, true);

			}

			throw e;

		}

	}



	private ChatbotResponse classifyOnce(ChatbotRequest payload, boolean strict) {

		CallAiProperties.Llm llm = callAiProperties.getLlm();

		String userMessage = buildUserMessage(payload);

		String resolvedClaudeApiKey = resolveClaudeApiKey();
		String resolvedClaudeModel = resolveClaudeModel();

		String systemInstruction = payload.isNewCustomer()

				? instructionBody + "\n" + inquirySheetAddendum

				: instructionBody;

		Map<String, Object> body = new LinkedHashMap<>();

		body.put("model", resolvedClaudeModel);
		body.put("max_tokens", CLAUDE_MAX_OUTPUT_TOKENS);
		// Opus 4.7+는 temperature 등 sampling 파라미터가 400 — strict/relaxed는 system 문구로만 구분
		body.put("system", (strict ? SYSTEM_STRICT : SYSTEM_RELAXED) + "\n" + systemInstruction);

		body.put("messages", List.of(Map.of("role", "user", "content", userMessage)));



		try {

			String content = llmGatewayRouter.chatJson(LlmRequestSpec.builder()

					.provider(LlmProvider.CLAUDE)

					.baseUrl(CLAUDE_BASE_URL)

					.path(CLAUDE_MESSAGES_PATH)

					.apiKey(resolvedClaudeApiKey)

					.model(resolvedClaudeModel)

					.timeoutMs(resolveClaudeReadTimeoutMs())

					.retryPolicy(LlmRetryPolicy.builder()

							.maxAttempts(Math.max(1, callAiProperties.getRetry().getMaxAttempts()))

							.initialBackoffMs(callAiProperties.getRetry().getInitialBackoffMs())

							.maxBackoffMs(callAiProperties.getRetry().getMaxBackoffMs())

							.build())

					.requestBody(body)

					.build())

					.getContent();

			JsonNode node = CallAiLlmJsonParser.parseTree(objectMapper, content);

			ChatbotResponse response = objectMapper.treeToValue(node, ChatbotResponse.class);

			if (response == null) {

				throw new CallAiClassificationException(CallAiFailureCodes.INVALID_RESPONSE,

						"Claude 응답 매핑 결과 null");

			}

			response.setRequestId(payload.getRequestId());

			response.setModel(resolvedClaudeModel);

			response.setPromptVersion(llm.getPromptVersion());

			return response;

		} catch (LlmGatewayException e) {

			throw new CallAiClassificationException(mapGatewayFailureCode(e.getErrorCode()),

					"Claude 호출 실패: " + e.getMessage(), e);

		} catch (IOException e) {

			throw new CallAiClassificationException(CallAiFailureCodes.INVALID_RESPONSE,

					"Claude 응답 JSON 처리 실패", e);

		}

	}



	private String resolveClaudeApiKey() {
		if (claudeApiKey != null && !claudeApiKey.isBlank()) {
			return claudeApiKey;
		}
		throw new CallAiClassificationException(CallAiFailureCodes.HTTP_4XX_CLIENT,
				"Claude API 키가 비어 있습니다(consultation.cap.claude-api-key / CONSULTATION_CAP_CLAUDE_API_KEY).");
	}

	private String resolveClaudeModel() {
		String model = callAiProperties.getLlm().getClaudeModel();
		if (model == null || model.isBlank()) {
			return DEFAULT_CLAUDE_MODEL;
		}
		return model;
	}

	private long resolveClaudeReadTimeoutMs() {
		long timeout = callAiProperties.getLlm().getClaudeReadTimeoutMs();
		return timeout > 0 ? timeout : 300_000L;
	}



	private String buildUserMessage(ChatbotRequest payload) {

		StringBuilder meta = new StringBuilder();

		appendLine(meta, "requestId", payload.getRequestId());

		appendLine(meta, "dbid", payload.getDbid());

		appendLine(meta, "customerId", payload.getCustomerId());

		appendLine(meta, "customerName", payload.getCustomerName());

		appendLine(meta, "franchiseId", payload.getFranchiseId());

		appendLine(meta, "franchiseName", payload.getFranchiseName());

		appendLine(meta, "caller", payload.getCaller());

		appendLine(meta, "callee", payload.getCallee());

		appendLine(meta, "callStartedAt", payload.getCallStartedAt());

		appendLine(meta, "callEndedAt", payload.getCallEndedAt());

		appendLine(meta, "durationSeconds", payload.getDurationSeconds());

		String transcriptText = payload.getTranscriptText() == null ? "" : payload.getTranscriptText();

		String sttText = payload.getSttText() == null ? "" : payload.getSttText();

		String priorConsult = payload.getCustomerConsultationContext() == null

				? ""

				: payload.getCustomerConsultationContext().trim();

		StringBuilder context = new StringBuilder();

		context.append(meta);

		if (!priorConsult.isEmpty()) {

			context.append("\n[고객 기존 상담 요약]\n")

					.append(priorConsult)

					.append("\n\n우선순위: 본 통화 전사·STT와 모순되면 반드시 [상담 전사 TXT]/[CARP STT TXT]를 따른다. ")

					.append("요약은 보조 참고(유형·보청기 맥락 힌트)로만 사용한다.\n");

		}

		context.append("\n[상담 전사 TXT]\n").append(transcriptText);

		if (!sttText.isBlank()) {

			context.append("\n\n[CARP STT TXT]\n").append(sttText);

		}

		context.append("\n\n지시: 예약/상담 분류와 draft 작성 시 [상담 전사 TXT]와 [CARP STT TXT]를 함께 참고하되, 충돌하면 더 구체적인 문장을 우선한다.");

		return context.toString();

	}



	private static void appendLine(StringBuilder sb, String k, Object v) {

		sb.append(k).append(": ").append(v == null ? "" : v).append('\n');

	}



	private static String mapGatewayFailureCode(LlmErrorCode errorCode) {

		if (errorCode == null) {

			return CallAiFailureCodes.UNKNOWN;

		}

		return switch (errorCode) {

			case HTTP_429 -> CallAiFailureCodes.HTTP_429;

			case HTTP_5XX -> CallAiFailureCodes.HTTP_5XX;

			case HTTP_4XX_CLIENT -> CallAiFailureCodes.HTTP_4XX_CLIENT;

			case TRANSIENT_NETWORK -> CallAiFailureCodes.TRANSIENT_NETWORK;

			case INVALID_RESPONSE -> CallAiFailureCodes.INVALID_RESPONSE;

			default -> CallAiFailureCodes.UNKNOWN;

		};

	}

}


