package com.hanahearing.customer.service.servicejourney.consultationai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmProvider;
import com.hanahearing.ai.core.LlmRequestSpec;
import com.hanahearing.ai.core.LlmRetryPolicy;
import com.hanahearing.customer.service.callai.support.CallAiLlmJsonParser;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.util.StreamUtils;

/** ANOS 상담 체크리스트 LLM 평가 — OpenAI json_object (CallAiClassificationClient 패턴) */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyConsultationAiClient {

	private static final int LLM_MAX_RETRIES = 3;
	private static final long LLM_RETRY_BASE_DELAY_MS = 700L;

	private final LlmGatewayRouter llmGatewayRouter;
	private final ObjectMapper objectMapper;
	private final ConsultationAiContextBuilder contextBuilder;

	@Value("${consultation.cap.openai-api-key:}")
	private String openAiApiKey;

	@Value("${consultation.cap.openai-model:gpt-4.1}")
	private String openAiModel;

	private String promptInstruction = "";

	@PostConstruct
	void loadPrompt() throws IOException {
		ClassPathResource resource =
				new ClassPathResource("prompt/service-journey-consultation-evaluation.txt");
		promptInstruction = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
	}

	/** OpenAI json_object — 후보 templateItemId 화이트리스트 밖 ID는 파싱 단계에서 폐기 */
	public List<ConsultationAiEvalRow> evaluate(
			ConsultationAiSnapshot snapshot, List<ConsultationAiEvalCandidate> candidates)
			throws IOException {
		if (openAiApiKey == null || openAiApiKey.isBlank()) {
			log.warn("[consultation-ai] openai-api-key missing, skip LLM");
			return List.of();
		}
		if (candidates.isEmpty()) {
			return List.of();
		}

		Map<String, Object> userPayload = contextBuilder.buildUserPayload(snapshot, candidates);
		String userJson = objectMapper.writeValueAsString(userPayload);
		Set<Long> allowedIds =
				candidates.stream()
						.map(ConsultationAiEvalCandidate::templateItemId)
						.collect(Collectors.toSet());

		log.info("[consultation-ai] 체크리스트 LLM 평가 provider=openai model={} candidates={}",
				openAiModel, candidates.size());

		Map<String, Object> body = new LinkedHashMap<>();
		body.put("model", openAiModel);
		body.put("temperature", 0.1);
		body.put("response_format", Map.of("type", "json_object"));
		body.put(
				"messages",
				List.of(
						Map.of(
								"role",
								"system",
								"content",
								"출력은 JSON 객체 하나만. 마크다운·코드펜스 금지.\n" + promptInstruction),
						Map.of("role", "user", "content", userJson)));

		String content =
				llmGatewayRouter
						.chatJson(
								LlmRequestSpec.builder()
										.provider(LlmProvider.OPENAI)
										.baseUrl("https://api.openai.com")
										.path("/v1/chat/completions")
										.apiKey(openAiApiKey.trim())
										.model(openAiModel)
										.timeoutMs(Duration.ofMinutes(3).toMillis())
										.retryPolicy(
												LlmRetryPolicy.builder()
														.maxAttempts(LLM_MAX_RETRIES)
														.initialBackoffMs(LLM_RETRY_BASE_DELAY_MS)
														.maxBackoffMs(5000L)
														.build())
										.requestBody(body)
										.build())
						.getContent();

		return parseEvaluations(content, allowedIds);
	}

	/** LLM JSON evaluations[].is_passed 를 읽고, 후보 templateItemId 밖은 폐기한다 */
	private List<ConsultationAiEvalRow> parseEvaluations(String content, Set<Long> allowedTemplateIds)
			throws IOException {
		if (content == null || content.isBlank()) {
			return List.of();
		}

		JsonNode root = CallAiLlmJsonParser.parseTree(objectMapper, content);
		JsonNode evaluations = root.get("evaluations");

		if (evaluations == null || !evaluations.isArray()) {
			return List.of();
		}

		List<ConsultationAiEvalRow> rows = new ArrayList<>();
		for (JsonNode node : evaluations) {
			if (!node.has("templateItemId")) {
				continue;
			}
			long templateItemId = node.get("templateItemId").asLong();
			if (!allowedTemplateIds.contains(templateItemId)) {
				continue;
			}
			boolean isPassed = node.has("is_passed") && node.get("is_passed").asBoolean(false);
			String reason = node.has("reason") ? node.get("reason").asText("") : "";
			rows.add(new ConsultationAiEvalRow(templateItemId, isPassed, reason));
		}
		return rows;
	}
}
