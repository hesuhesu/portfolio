package com.hanahearing.ai.core.provider;

import com.hanahearing.ai.core.LlmErrorCode;
import com.hanahearing.ai.core.LlmGatewayException;
import com.hanahearing.ai.core.LlmRequestSpec;
import java.time.Duration;
import java.util.concurrent.ThreadLocalRandom;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

/** provider 공통 재시도/백오프 지원 클래스. */
@Slf4j
abstract class AbstractLlmGatewaySupport {

	protected String postJsonWithRetry(LlmRequestSpec spec, WebClient client) {
		int maxAttempts = Math.max(1, spec.getRetryPolicy().getMaxAttempts());
		long initialBackoff = spec.getRetryPolicy().getInitialBackoffMs();
		long maxBackoff = spec.getRetryPolicy().getMaxBackoffMs();
		Exception lastFailure = null;

		for (int attempt = 1; attempt <= maxAttempts; attempt++) {
			try {
				return client.post()
						.uri(spec.getPath())
						.contentType(MediaType.APPLICATION_JSON)
						.headers(h -> applyAuthHeader(h, spec))
						.bodyValue(spec.getRequestBody())
						.retrieve()
						.bodyToMono(String.class)
						.block(Duration.ofMillis(spec.getTimeoutMs()));
			} catch (WebClientResponseException e) {
				lastFailure = e;
				int status = e.getStatusCode().value();
				if (status >= 400 && status < 500) {
					log.warn("[ai-gateway] client error provider={} status={} body={}",
							spec.getProvider(), status, e.getResponseBodyAsString());
				}
				if (shouldRetryHttp(status) && attempt < maxAttempts) {
					log.warn("[ai-gateway] retry provider={} status={} attempt={}/{}",
							spec.getProvider(), status, attempt, maxAttempts);
					sleepBackoff(attempt, initialBackoff, maxBackoff);
					continue;
				}
				throw new LlmGatewayException(mapHttpStatusToErrorCode(status), status,
						"LLM HTTP 오류 status=" + status, e);
			} catch (LlmGatewayException e) {
				throw e;
			} catch (Exception e) {
				lastFailure = e;
				throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "LLM 호출 처리 실패", e);
			}
		}

		throw new LlmGatewayException(LlmErrorCode.TRANSIENT_NETWORK, "LLM 호출 실패(재시도 소진)", lastFailure);
	}

	protected abstract void applyAuthHeader(org.springframework.http.HttpHeaders headers, LlmRequestSpec spec);

	private static boolean shouldRetryHttp(int status) {
		return status == 429 || status == 500 || status == 502 || status == 503 || status == 504;
	}

	private static LlmErrorCode mapHttpStatusToErrorCode(int status) {
		if (status == 429) {
			return LlmErrorCode.HTTP_429;
		}
		if (status >= 500) {
			return LlmErrorCode.HTTP_5XX;
		}
		if (status >= 400) {
			return LlmErrorCode.HTTP_4XX_CLIENT;
		}
		return LlmErrorCode.UNKNOWN;
	}

	private static void sleepBackoff(int attempt, long initialBackoffMs, long maxBackoffMs) {
		long exp = (long) (initialBackoffMs * Math.pow(2, attempt - 1));
		long jitter = ThreadLocalRandom.current().nextLong(0, Math.max(1, initialBackoffMs / 2));
		long delay = Math.min(exp + jitter, maxBackoffMs);
		try {
			Thread.sleep(delay);
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
		}
	}
}
