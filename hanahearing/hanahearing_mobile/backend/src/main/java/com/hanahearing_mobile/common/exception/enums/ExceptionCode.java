package com.hanahearing_mobile.common.exception.enums;

import org.springframework.http.HttpStatus;

/**
 * 예외 코드 공통 계약 — {@link CommonExceptionCode} 및 각 도메인 `{Domain}ExceptionCode` enum의 부모.
 * 도메인 enum은 `{domain}.exception` 패키지에 {@code implements ExceptionCode}로 둔다.
 */
public interface ExceptionCode {

	String getCode();

	String getMessage();

	HttpStatus getHttpStatus();
}
