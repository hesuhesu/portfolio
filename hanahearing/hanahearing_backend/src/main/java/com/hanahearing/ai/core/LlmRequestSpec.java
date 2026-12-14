package com.hanahearing.ai.core;

import java.util.Map;
import lombok.Builder;
import lombok.Value;

/** 공통 LLM 호출 입력 명세. provider별 구현체가 body를 그대로 전송한다. */
@Value
@Builder
public class LlmRequestSpec {
	LlmProvider provider;
	String baseUrl;
	String path;
	String apiKey;
	String model;
	long timeoutMs;
	LlmRetryPolicy retryPolicy;
	Map<String, Object> requestBody;
}
