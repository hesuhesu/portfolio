package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;
import io.swagger.v3.oas.annotations.Hidden;
import jakarta.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.apache.catalina.connector.ClientAbortException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authorization.AuthorizationDeniedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@Hidden
@Slf4j
@RestControllerAdvice
public class ExceptionAdvice {

	// 클라이언트가 응답 수신을 중단한 경우는 서버 오류 응답을 강제하지 않고 로그만 남긴다.
	@ExceptionHandler(ClientAbortException.class)
	public void handleClientAbortException(ClientAbortException e) {
		log.warn("Client aborted response stream: {}", e.getClass().getSimpleName());
	}

	/** 예상 가능한 JWT/리프레시 실패 — ERROR 스택 없이 처리 */
	@ExceptionHandler(TokenException.class)
	public ResponseEntity<Map<String, Object>> tokenExceptionHandler(TokenException e) {
		Map<String, Object> result = new HashMap<>();
		result.put("code", e.getCode());
		result.put("message", e.getMessage());

		if (ExceptionCode.GENERATE_TOKEN_FAILED.getCode().equals(e.getCode())) {
			log.warn("Token error: code={}, message={}", e.getCode(), e.getMessage());
		} else {
			log.debug("Token error: code={}, message={}", e.getCode(), e.getMessage());
		}

		return ResponseEntity.status(e.getHttpStatus()).body(result);
	}

	@ExceptionHandler(CommonException.class)
	public ResponseEntity<Map<String, Object>> commonExceptionHandler(CommonException e) {
		Map<String, Object> result = new HashMap<>();
		result.put("code", e.getCode());
		result.put("message", e.getMessage());

		if (e.getData() != null) { // 🔸 data 있을 때만 포함
			result.put("data", e.getData());
		}

		log.error("Exception occured -", e);
		e.printStackTrace();

		return ResponseEntity.status(e.getHttpStatus()).body(result);
	}

	@ExceptionHandler(BarobillException.class)
	public ResponseEntity<Map<String, Object>> barobillExceptionHandler(BarobillException e) {
		Map<String, Object> result = new HashMap<>();
		result.put("code", e.getCode());
		result.put("message", e.getMessage());

		log.error("Exception occured -", e);
		e.printStackTrace();

		return ResponseEntity.badRequest().body(result);
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, Object>> methodArgumentNotValidExceptionHandler(
			MethodArgumentNotValidException e) {
		Map<String, Object> result = new HashMap<>();
		// TODO: temp code
		result.put("code", "0001");
		result.put("message", e.getBindingResult().getFieldError().getDefaultMessage());

		log.error("Exception occured -", e);
		e.printStackTrace();

		return ResponseEntity.badRequest().body(result);
	}

	@ExceptionHandler(ExcelParsingException.class)
	public ResponseEntity<Map<String, Object>> handleExcelParsingException(ExcelParsingException e) {

		Map<String, Object> result = new HashMap<>();
		result.put("code", e.getCode());
		result.put("message", e.getMessage());
		return ResponseEntity.badRequest().body(result);

	}


//	@ExceptionHandler({PersistenceException.class, MyBatisSystemException.class})
//	public ResponseEntity<Map<String, Object>> handleMyBatisException(Exception e) {
//		Map<String, Object> result = new HashMap<>();
//		result.put("code", ExceptionCode.DATABASE_ERROR.getCode());
//		result.put("message", ExceptionCode.DATABASE_ERROR.getMessage());
//		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
//	}

//	@ExceptionHandler(NullPointerException.class)
//	public ResponseEntity<Map<String, Object>> handleNullPointerException(NullPointerException e) {
//		Map<String, Object> result = new HashMap<>();
//		result.put("code", ExceptionCode.NULL_PROCESSING_ERROR.getCode());
//		result.put("message", ExceptionCode.NULL_PROCESSING_ERROR.getMessage());
//		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
//	}

	@ExceptionHandler(AuthorizationDeniedException.class)
	public ResponseEntity<Map<String, Object>> handleAuthorizationDeniedException(AuthorizationDeniedException e) {
		log.error("Exception occured -", e);

		Map<String, Object> result = new HashMap<>();
		result.put("code", "E403");
		result.put("message", "접근 권한이 없습니다.");

		return ResponseEntity.status(403).body(result);
	}

	/** 지원하지 않는 HTTP 메서드 — 요청 URI·허용 메서드를 로그에 남겨 원인 API 추적 */
	@ExceptionHandler(HttpRequestMethodNotSupportedException.class)
	public ResponseEntity<Map<String, Object>> handleHttpRequestMethodNotSupported(
			HttpRequestMethodNotSupportedException e,
			HttpServletRequest request) {
		if (isRootPostProbe(request)) {
			// 루트 POST(봇·스캐너)는 한 줄만 남기고 스택 트레이스 생략
			log.warn(
					"HTTP method not supported - requestMethod={}, uri={}, supportedMethods={}",
					request.getMethod(),
					requestUriWithQuery(request),
					e.getSupportedHttpMethods());
		} else {
			log.error(
					"HTTP method not supported - requestMethod={}, uri={}, supportedMethods={}",
					request.getMethod(),
					requestUriWithQuery(request),
					e.getSupportedHttpMethods(),
					e);
		}

		Map<String, Object> result = new HashMap<>();
		result.put("code", "9999");
		result.put("message", "서버 내부 오류가 발생했습니다.");

		return ResponseEntity.status(500).body(result);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleDefaultException(Exception e) {
		log.error("Exception occured -", e);

		Map<String, Object> result = new HashMap<>();
		result.put("code", "9999");
		result.put("message", "서버 내부 오류가 발생했습니다.");

		return ResponseEntity.status(500).body(result);
	}

    /** 경로·쿼리 파라미터 타입 불일치 — URI·파라미터명을 로그에 남겨 원인 API 추적 */
    @ExceptionHandler({MethodArgumentTypeMismatchException.class, TypeMismatchException.class})
    public ResponseEntity<Map<String, Object>> handleTypeMismatchException(
            Exception e,
            HttpServletRequest request) {
        if (e instanceof MethodArgumentTypeMismatchException matme) {
            log.error(
                    "Request parameter type mismatch - requestMethod={}, uri={}, param={}, requiredType={}, value={}",
                    request.getMethod(),
                    requestUriWithQuery(request),
                    matme.getName(),
                    matme.getRequiredType() != null ? matme.getRequiredType().getSimpleName() : null,
                    matme.getValue(),
                    e);
        } else {
            log.error(
                    "Request parameter type mismatch - requestMethod={}, uri={}",
                    request.getMethod(),
                    requestUriWithQuery(request),
                    e);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("code", "9999");

        String message = "요청 값의 타입이 올바르지 않습니다.";
        if (e instanceof MethodArgumentTypeMismatchException matme) {
            String param = matme.getName(); // 예: "ordersId"
            String requiredType = matme.getRequiredType() != null ? matme.getRequiredType().getSimpleName() : "요구 타입";
            Object value = matme.getValue();
            message = String.format("요청 경로의 '%s'는 %s 타입이어야 합니다. (입력값: %s)", param, requiredType, String.valueOf(value));
        }
        result.put("message", message);

        return ResponseEntity.badRequest().body(result);
    }

    /** context-path 포함 URI + 쿼리스트링 */
    private static String requestUriWithQuery(HttpServletRequest request) {
        String uri = request.getRequestURI();
        String query = request.getQueryString();
        return query != null ? uri + "?" + query : uri;
    }

	/** SPA 루트 GET 전용 경로에 대한 외부 POST 프로브(봇·스캐너) */
	private static boolean isRootPostProbe(HttpServletRequest request) {
		return "POST".equalsIgnoreCase(request.getMethod())
				&& "/".equals(request.getRequestURI());
	}

}

