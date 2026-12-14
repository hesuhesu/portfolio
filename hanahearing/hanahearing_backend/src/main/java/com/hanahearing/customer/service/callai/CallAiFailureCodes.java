package com.hanahearing.customer.service.callai;

import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.List;
import java.util.Set;

/** 통화 AI 분류 실패 코드 — 스케줄 재시도 화이트리스트와 매핑에 사용 */
public final class CallAiFailureCodes {

	public static final String TRANSIENT_NETWORK = "TRANSIENT_NETWORK";
	public static final String HTTP_5XX = "HTTP_5XX";
	public static final String HTTP_429 = "HTTP_429";
	public static final String HTTP_4XX_CLIENT = "HTTP_4XX_CLIENT";
	public static final String TIMEOUT = "TIMEOUT";
	public static final String INVALID_RESPONSE = "INVALID_RESPONSE";
	public static final String VALIDATION_FAILED = "VALIDATION_FAILED";
	public static final String FILE_NOT_FOUND = "FILE_NOT_FOUND";
	/** 알 수 없음(레거시 CLASSIFICATION_FAILED 등과 구분) */
	public static final String UNKNOWN = "UNKNOWN";
	/** 레거시 DB 행 호환 */
	public static final String CLASSIFICATION_FAILED = "CLASSIFICATION_FAILED";

	private static final Set<String> SCHEDULER_RETRYABLE = Set.of(
			TRANSIENT_NETWORK,
			HTTP_5XX,
			HTTP_429,
			INVALID_RESPONSE,
			UNKNOWN,
			CLASSIFICATION_FAILED);

	private CallAiFailureCodes() {
	}

	/** 스케줄러가 자동 재분류를 시도할 failure_code 집합 */
	public static List<String> schedulerRetryableCodesList() {
		return List.copyOf(SCHEDULER_RETRYABLE);
	}

	/** 예외를 failure_code 문자열로 매핑한다 */
	public static String resolveFailureCode(Throwable error) {
		Throwable current = error;
		while (current != null) {
			if (current instanceof CallAiClassificationException c) {
				return c.getFailureCode();
			}
			current = current.getCause();
		}
		if (error instanceof CommonException ce) {
			String code = ce.getCode();
			if (ExceptionCode.INVALID_REQUEST.getCode().equals(code)) {
				return VALIDATION_FAILED;
			}
			if (ExceptionCode.FAILED_PARSING.getCode().equals(code)) {
				return INVALID_RESPONSE;
			}
			if (ExceptionCode.NOT_FOUND_FILE.getCode().equals(code)) {
				return FILE_NOT_FOUND;
			}
		}
		return UNKNOWN;
	}
}
