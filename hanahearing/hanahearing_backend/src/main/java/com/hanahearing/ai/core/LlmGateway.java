package com.hanahearing.ai.core;

/** provider별 HTTP 호출을 숨기는 공통 게이트웨이 포트. */
public interface LlmGateway {
	LlmProvider provider();

	LlmRawResponse chatJson(LlmRequestSpec requestSpec);
}
