package com.hanahearing.customer.service.callai;

import lombok.Getter;

/** 통화 AI(Claude) HTTP/파싱 실패 시 failure_code 를 보존한다 */
@Getter
public class CallAiClassificationException extends RuntimeException {

	private final String failureCode;

	public CallAiClassificationException(String failureCode, String message) {
		super(message);
		this.failureCode = failureCode;
	}

	public CallAiClassificationException(String failureCode, String message, Throwable cause) {
		super(message, cause);
		this.failureCode = failureCode;
	}
}
