package com.hanahearing_mobile.common.exception;

import com.hanahearing_mobile.common.exception.enums.ExceptionCode;
import com.hanahearing_mobile.common.exception.failure.FieldViolation;
import com.hanahearing_mobile.common.exception.failure.ValidationFailure;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

/** 비즈니스 예외 — GlobalExceptionHandler에서 CommonResponse로 변환 */
@Getter
@NoArgsConstructor
public class CommonException extends RuntimeException {

	protected String code;
	protected String message;
	private Object result;
	protected HttpStatus httpStatus = HttpStatus.BAD_REQUEST;

	public CommonException(ExceptionCode exceptionCode) {
		super(exceptionCode.getMessage());
		this.code = exceptionCode.getCode();
		this.message = exceptionCode.getMessage();
		this.httpStatus = exceptionCode.getHttpStatus();
	}

	public CommonException(ExceptionCode exceptionCode, String additionalMessage) {
		super(exceptionCode.getMessage());
		this.code = exceptionCode.getCode();
		this.message = exceptionCode.getMessage() + additionalMessage;
		this.httpStatus = exceptionCode.getHttpStatus();
	}

	public CommonException(ExceptionCode exceptionCode, Object result) {
		super(exceptionCode.getMessage());
		this.code = exceptionCode.getCode();
		this.message = exceptionCode.getMessage();
		this.result = result;
		this.httpStatus = exceptionCode.getHttpStatus();
	}

	/** 단건 실패 — message는 violation이, result는 구조화 데이터 */
	public static CommonException of(ExceptionCode exceptionCode, FieldViolation violation) {
		CommonException ex = new CommonException();
		ex.code = exceptionCode.getCode();
		ex.message = violation.toUserMessage();
		ex.result = violation;
		ex.httpStatus = exceptionCode.getHttpStatus();
		return ex;
	}

	/** 다건 실패 — message는 요약, result는 violation 목록 */
	public static CommonException of(ExceptionCode exceptionCode, ValidationFailure failure) {
		CommonException ex = new CommonException();
		ex.code = exceptionCode.getCode();
		ex.message = failure.toSummaryMessage();
		ex.result = failure.violations();
		ex.httpStatus = exceptionCode.getHttpStatus();
		return ex;
	}

	@Override
	public String getMessage() {
		return message;
	}
}
