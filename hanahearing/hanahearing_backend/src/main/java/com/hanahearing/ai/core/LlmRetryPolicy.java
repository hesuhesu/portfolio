package com.hanahearing.ai.core;

import lombok.Builder;
import lombok.Value;

/** 재시도/백오프 정책. 도메인별 프로퍼티를 전달받아 공통 호출에 적용한다. */
@Value
@Builder
public class LlmRetryPolicy {
	@Builder.Default
	int maxAttempts = 1;
	@Builder.Default
	long initialBackoffMs = 500L;
	@Builder.Default
	long maxBackoffMs = 10_000L;
}
