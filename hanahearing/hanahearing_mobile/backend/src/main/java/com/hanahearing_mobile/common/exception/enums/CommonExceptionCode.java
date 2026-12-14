package com.hanahearing_mobile.common.exception.enums;

import com.hanahearing_mobile.common.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

/** 공통(인프라) 예외 코드 — {@link ExceptionCode} 구현체 */
@Getter
@RequiredArgsConstructor
public enum CommonExceptionCode implements ExceptionCode {

	INVALID_REQUEST("E000001", "잘못된 요청입니다.", HttpStatus.BAD_REQUEST),
	INTERNAL_SERVER_ERROR("E000002", "예기치 못한 에러가 발생했습니다.", HttpStatus.INTERNAL_SERVER_ERROR),

	INVALID_APP_CODE("E000010", "앱코드가 유효하지 않습니다.", HttpStatus.UNAUTHORIZED),
	INVALID_OTP("E000011", "OTP가 유효하지 않습니다.", HttpStatus.UNAUTHORIZED),
	INVALID_TOKEN("E000012", "토큰이 유효하지 않습니다.", HttpStatus.UNAUTHORIZED),
	EXPIRED_TOKEN("E000013", "토큰이 만료되었습니다.", HttpStatus.UNAUTHORIZED),
	MISSING_CLAIMS("E000014", "토큰 클레임이 없습니다.", HttpStatus.UNAUTHORIZED),
	GENERATE_TOKEN_FAILED("E000015", "토큰 생성에 실패했습니다.", HttpStatus.INTERNAL_SERVER_ERROR);

	private final String code;
	private final String message;
	private final HttpStatus httpStatus;
}
