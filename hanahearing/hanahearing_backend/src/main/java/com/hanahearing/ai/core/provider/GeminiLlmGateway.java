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

/** Gemini generateContent(JSON) 호출 구현체. */
@Component
public class GeminiLlmGateway extends AbstractLlmGatewaySupport implements LlmGateway {

	private final ObjectMapper objectMapper;
	private final WebClient.Builder webClientBuilder;

	public GeminiLlmGateway(ObjectMapper objectMapper, WebClient.Builder webClientBuilder) {
		this.objectMapper = objectMapper;
		this.webClientBuilder = webClientBuilder;
	}

	@Override
	public LlmProvider provider() {
		return LlmProvider.GEMINI;
	}

	@Override
	public LlmRawResponse chatJson(LlmRequestSpec spec) {
		validateRequest(spec);
		WebClient client = webClientBuilder.baseUrl(trimBaseUrl(spec.getBaseUrl())).build();
		String rawJson = postJsonWithRetry(spec, client);
		try {
			JsonNode root = objectMapper.readTree(rawJson);
			JsonNode contentNode = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
			String content = contentNode.asText("");
			if (contentNode.isMissingNode() || content.isBlank()) {
				throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE,
						"Gemini candidates[0].content.parts[0].text 없음");
			}
			String finishReason = root.path("candidates").path(0).path("finishReason").asText(null);
			return LlmRawResponse.builder()
					.provider(LlmProvider.GEMINI)
					.rawJson(rawJson)
					.content(content)
					.model(spec.getModel())
					.finishReason(finishReason)
					.build();
		} catch (LlmGatewayException e) {
			throw e;
		} catch (Exception e) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "Gemini 응답 JSON 처리 실패", e);
		}
	}

	@Override
	protected void applyAuthHeader(HttpHeaders headers, LlmRequestSpec spec) {
		// Gemini API 키는 query param으로 전달한다.
	}

	private static void validateRequest(LlmRequestSpec spec) {
		if (spec == null) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "LLM 요청이 비어 있습니다.");
		}
		if (spec.getApiKey() == null || spec.getApiKey().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.HTTP_4XX_CLIENT, "Gemini API 키가 비어 있습니다.");
		}
		if (spec.getPath() == null || spec.getPath().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "Gemini API 경로가 비어 있습니다.");
		}
	}

	private static String trimBaseUrl(String baseUrl) {
		if (baseUrl == null || baseUrl.isBlank()) {
			return "https://generativelanguage.googleapis.com";
		}
		return baseUrl.replaceAll("/$", "");
	}
}
