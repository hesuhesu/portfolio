package com.hanahearing.ai.core.provider;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.ai.core.LlmErrorCode;
import com.hanahearing.ai.core.LlmGateway;
import com.hanahearing.ai.core.LlmGatewayException;
import com.hanahearing.ai.core.LlmProvider;
import com.hanahearing.ai.core.LlmRawResponse;
import com.hanahearing.ai.core.LlmRequestSpec;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

/** Anthropic Messages API(JSON) 호출 구현체. */
@Component
public class ClaudeLlmGateway extends AbstractLlmGatewaySupport implements LlmGateway {

	private static final String ANTHROPIC_VERSION = "2023-06-01";

	private final ObjectMapper objectMapper;
	private final WebClient.Builder webClientBuilder;

	public ClaudeLlmGateway(ObjectMapper objectMapper, WebClient.Builder webClientBuilder) {
		this.objectMapper = objectMapper;
		this.webClientBuilder = webClientBuilder;
	}

	@Override
	public LlmProvider provider() {
		return LlmProvider.CLAUDE;
	}

	@Override
	public LlmRawResponse chatJson(LlmRequestSpec spec) {
		validateRequest(spec);
		WebClient client = webClientBuilder.baseUrl(trimBaseUrl(spec.getBaseUrl())).build();
		String rawJson = postJsonWithRetry(spec, client);
		try {
			JsonNode root = objectMapper.readTree(rawJson);
			JsonNode contentNode = root.path("content").path(0).path("text");
			String content = contentNode.asText("");
			if (contentNode.isMissingNode() || content.isBlank()) {
				throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE,
						"Claude content[0].text 없음");
			}
			String stopReason = root.path("stop_reason").asText(null);
			return LlmRawResponse.builder()
					.provider(LlmProvider.CLAUDE)
					.rawJson(rawJson)
					.content(content)
					.model(spec.getModel())
					.finishReason(stopReason)
					.build();
		} catch (LlmGatewayException e) {
			throw e;
		} catch (Exception e) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "Claude 응답 JSON 처리 실패", e);
		}
	}

	@Override
	protected void applyAuthHeader(HttpHeaders headers, LlmRequestSpec spec) {
		headers.set("x-api-key", spec.getApiKey().trim());
		headers.set("anthropic-version", ANTHROPIC_VERSION);
	}

	private static void validateRequest(LlmRequestSpec spec) {
		if (spec == null) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "LLM 요청이 비어 있습니다.");
		}
		if (spec.getApiKey() == null || spec.getApiKey().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.HTTP_4XX_CLIENT, "Claude API 키가 비어 있습니다.");
		}
		if (spec.getPath() == null || spec.getPath().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "Claude API 경로가 비어 있습니다.");
		}
	}

	private static String trimBaseUrl(String baseUrl) {
		if (baseUrl == null || baseUrl.isBlank()) {
			return "https://api.anthropic.com";
		}
		return baseUrl.replaceAll("/$", "");
	}
}
