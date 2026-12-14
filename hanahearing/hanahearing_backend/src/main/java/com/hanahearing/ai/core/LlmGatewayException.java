package com.hanahearing.ai.core;

import lombok.Getter;

/** 공통 게이트웨이 예외. 도메인별 에러 체계로 변환하기 위한 표준 포맷이다. */
@Getter
public class LlmGatewayException extends RuntimeException {

	private final LlmErrorCode errorCode;
	private final Integer httpStatus;

	public LlmGatewayException(LlmErrorCode errorCode, String message) {
		super(message);
		this.errorCode = errorCode;
		this.httpStatus = null;
	}

	public LlmGatewayException(LlmErrorCode errorCode, String message, Throwable cause) {
		super(message, cause);
		this.errorCode = errorCode;
		this.httpStatus = null;
	}

	public LlmGatewayException(LlmErrorCode errorCode, Integer httpStatus, String message, Throwable cause) {
		super(message, cause);
		this.errorCode = errorCode;
		this.httpStatus = httpStatus;
	}
}
