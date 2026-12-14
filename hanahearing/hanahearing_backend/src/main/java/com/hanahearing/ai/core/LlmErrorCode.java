package com.hanahearing.ai.core;

/** 공통 AI 호출 실패 코드. 도메인 서비스에서 자체 예외 코드로 매핑한다. */
public enum LlmErrorCode {
	HTTP_429,
	HTTP_4XX_CLIENT,
	HTTP_5XX,
	INVALID_RESPONSE,
	TRANSIENT_NETWORK,
	UNKNOWN
}
