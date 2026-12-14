package com.hanahearing_mobile.common.exception;

import com.hanahearing_mobile.common.CommonResponse;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.common.exception.enums.ExceptionCode;
import io.swagger.v3.oas.annotations.Hidden;
import lombok.extern.slf4j.Slf4j;
import org.apache.catalina.connector.ClientAbortException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authorization.AuthorizationDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

/**
 * 전역 예외 → {@link CommonResponse} JSON 변환.
 *
 * <p>응답 형식: {@code { code, message, result? }}. {@code result}는 null이면 필드 생략.
 *
 * <p>매핑 요약:
 * <ul>
 *   <li>{@link CommonException} — {@code e.getCode()}, {@code e.getMessage()}, {@code e.getHttpStatus()},
 *       {@code e.getResult()}(선택). HTTP status는 {@link ExceptionCode} 구현 enum 정본.</li>
 *   <li>{@link MethodArgumentNotValidException} — {@code 0001}, 첫 필드 검증 메시지</li>
 *   <li>{@link AuthorizationDeniedException} — {@code E403}</li>
 *   <li>타입 불일치 — {@code 9999}, 파라미터명·기대 타입 포함 메시지</li>
 *   <li>그 외 {@link Exception} — HTTP 500, {@code 9999}</li>
 * </ul>
 *
 * <p>공통 enum: {@link com.hanahearing_mobile.common.exception.enums.CommonExceptionCode}.
 * 도메인 enum은 {@code *ExceptionCode} — {@link ExceptionCode} 구현.
 */
@Hidden
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(ClientAbortException.class)
	public void handleClientAbortException(ClientAbortException e) {
		log.warn("Client aborted response stream: {}", e.getClass().getSimpleName());
	}

	@ExceptionHandler(CommonException.class)
	public ResponseEntity<CommonResponse<Object>> commonExceptionHandler(CommonException e) {
		logCommonException(e);

		CommonResponse.CommonResponseBuilder<Object> builder = CommonResponse.<Object>builder()
				.code(e.getCode())
				.message(e.getMessage());
		if (e.getResult() != null) {
			builder.result(e.getResult());
		}
		return ResponseEntity.status(e.getHttpStatus()).body(builder.build());
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<CommonResponse<Void>> methodArgumentNotValidExceptionHandler(
			MethodArgumentNotValidException e) {
		log.error("Exception occurred -", e);

		String message = e.getBindingResult().getFieldError() != null
				? e.getBindingResult().getFieldError().getDefaultMessage()
				: "요청 값이 올바르지 않습니다.";

		return error(HttpStatus.BAD_REQUEST, "0001", message);
	}

	@ExceptionHandler(AuthorizationDeniedException.class)
	public ResponseEntity<CommonResponse<Void>> handleAuthorizationDeniedException(AuthorizationDeniedException e) {
		log.error("Exception occurred -", e);
		return error(HttpStatus.FORBIDDEN, "E403", "접근 권한이 없습니다.");
	}

	@ExceptionHandler({MethodArgumentTypeMismatchException.class, TypeMismatchException.class})
	public ResponseEntity<CommonResponse<Void>> handleTypeMismatchException(Exception e) {
		log.error("Exception occurred -", e);

		String message = "요청 값의 타입이 올바르지 않습니다.";
		if (e instanceof MethodArgumentTypeMismatchException matme) {
			String param = matme.getName();
			String requiredType = matme.getRequiredType() != null
					? matme.getRequiredType().getSimpleName()
					: "요구 타입";
			Object value = matme.getValue();
			message = String.format(
					"요청 경로의 '%s'는 %s 타입이어야 합니다. (입력값: %s)",
					param,
					requiredType,
					String.valueOf(value));
		}

		return error(HttpStatus.BAD_REQUEST, "9999", message);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<CommonResponse<Void>> handleDefaultException(Exception e) {
		log.error("Exception occurred -", e);
		return error(HttpStatus.INTERNAL_SERVER_ERROR, "9999", "서버 내부 오류가 발생했습니다.");
	}

	private void logCommonException(CommonException e) {
		if (CommonExceptionCode.GENERATE_TOKEN_FAILED.getCode().equals(e.getCode())) {
			log.warn("Token error: code={}, message={}", e.getCode(), e.getMessage());
			return;
		}
		if (HttpStatus.UNAUTHORIZED.equals(e.getHttpStatus())) {
			log.debug("Auth error: code={}, message={}", e.getCode(), e.getMessage());
			return;
		}
		log.error("Exception occurred -", e);
	}

	private ResponseEntity<CommonResponse<Void>> error(HttpStatus status, String code, String message) {
		return ResponseEntity.status(status)
				.body(CommonResponse.<Void>builder()
						.code(code)
						.message(message)
						.build());
	}
}
