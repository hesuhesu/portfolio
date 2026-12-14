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

/** OpenAI Chat Completions(JSON object) 호출 구현체. */
@Component
public class OpenAiLlmGateway extends AbstractLlmGatewaySupport implements LlmGateway {

	private final ObjectMapper objectMapper;
	private final WebClient.Builder webClientBuilder;

	public OpenAiLlmGateway(ObjectMapper objectMapper, WebClient.Builder webClientBuilder) {
		this.objectMapper = objectMapper;
		this.webClientBuilder = webClientBuilder;
	}

	@Override
	public LlmProvider provider() {
		return LlmProvider.OPENAI;
	}

	@Override
	public LlmRawResponse chatJson(LlmRequestSpec spec) {
		validateRequest(spec);
		WebClient client = webClientBuilder.baseUrl(trimBaseUrl(spec.getBaseUrl())).build();
		String rawJson = postJsonWithRetry(spec, client);
		try {
			JsonNode root = objectMapper.readTree(rawJson);
			JsonNode contentNode = root.path("choices").path(0).path("message").path("content");
			String content = contentNode.asText("");
			if (contentNode.isMissingNode() || content.isBlank()) {
				throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE,
						"OpenAI choices[0].message.content 없음");
			}
			String finishReason = root.path("choices").path(0).path("finish_reason").asText(null);
			return LlmRawResponse.builder()
					.provider(LlmProvider.OPENAI)
					.rawJson(rawJson)
					.content(content)
					.model(spec.getModel())
					.finishReason(finishReason)
					.build();
		} catch (LlmGatewayException e) {
			throw e;
		} catch (Exception e) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "OpenAI 응답 JSON 처리 실패", e);
		}
	}

	@Override
	protected void applyAuthHeader(HttpHeaders headers, LlmRequestSpec spec) {
		headers.setBearerAuth(spec.getApiKey().trim());
	}

	private static void validateRequest(LlmRequestSpec spec) {
		if (spec == null) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "LLM 요청이 비어 있습니다.");
		}
		if (spec.getApiKey() == null || spec.getApiKey().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.HTTP_4XX_CLIENT, "OpenAI API 키가 비어 있습니다.");
		}
		if (spec.getPath() == null || spec.getPath().isBlank()) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "OpenAI API 경로가 비어 있습니다.");
		}
	}

	private static String trimBaseUrl(String baseUrl) {
		if (baseUrl == null || baseUrl.isBlank()) {
			return "https://api.openai.com";
		}
		return baseUrl.replaceAll("/$", "");
	}
}
