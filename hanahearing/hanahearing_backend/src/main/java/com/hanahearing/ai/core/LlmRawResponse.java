package com.hanahearing.ai.core;

import lombok.Builder;
import lombok.Value;

/** 공통 게이트웨이가 반환하는 LLM 원문/추출 텍스트 응답. */
@Value
@Builder
public class LlmRawResponse {
	String rawJson;
	String content;
	String model;
	LlmProvider provider;
	/** Claude stop_reason / Gemini finishReason / OpenAI finish_reason */
	String finishReason;
}
