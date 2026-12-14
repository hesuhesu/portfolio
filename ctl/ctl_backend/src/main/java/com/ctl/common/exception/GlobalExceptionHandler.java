package com.ctl.common.exception;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.exception.enums.ExceptionEnum;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(CommonExceptions.class)
    public ResponseEntity<DefaultRes.ApiResponse<Object>> handleCommonException(CommonExceptions e) {

        return ResponseEntity
                .status(e.getHttpStatus())
                .body(
                        DefaultRes.ApiResponse.builder()
                                .code(e.getCode())
                                .message(e.getMessage())
                                .result(e.getData()) // ★ access_token 포함됨
                                .build()
                );
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Map<String, Object>> handleAccessDeniedException(
            AccessDeniedException e,
            HttpServletRequest request
    ) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", 403);
        body.put("error", "FORBIDDEN");
        body.put("message", "접근 권한이 없습니다.");
        body.put("path", request.getRequestURI());

        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(body);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationException(MethodArgumentNotValidException e) {

        String message = e.getBindingResult()
                .getFieldErrors()
                .getFirst()
                .getDefaultMessage();

        assert message != null;
        return ResponseEntity
                .badRequest()
                .body(Map.of(
                        "code", "VALIDATION_ERROR",
                        "message", message
                ));
    }

    /** IndexController 등에서 던진 HTTP 상태 예외 — generic Exception 핸들러(E999999)로 흡수되지 않도록 분리 */
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Void> handleResponseStatusException(ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode()).build();
    }

    @ExceptionHandler(DuplicateKeyException.class)
    public ResponseEntity<DefaultRes.ApiResponse<Object>> handleDuplicateKeyException(
            DuplicateKeyException e,
            HttpServletRequest request
    ) {
        log.warn("중복 키 제약 위반 path={}", request.getRequestURI(), e);
        CommonExceptions ex = new CommonExceptions(ExceptionEnum.DUPLICATE_KEY);
        return ResponseEntity
                .status(ex.getHttpStatus())
                .body(
                        DefaultRes.ApiResponse.builder()
                                .code(ex.getCode())
                                .message(ex.getMessage())
                                .build()
                );
    }

    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<DefaultRes.ApiResponse<Object>> handleDataAccessException(
            DataAccessException e,
            HttpServletRequest request
    ) {
        log.error("DB 오류 path={}", request.getRequestURI(), e);
        CommonExceptions ex = new CommonExceptions(ExceptionEnum.DATABASE_ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
        return ResponseEntity
                .status(ex.getHttpStatus())
                .body(
                        DefaultRes.ApiResponse.builder()
                                .code(ex.getCode())
                                .message(ex.getMessage())
                                .build()
                );
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<DefaultRes.ApiResponse<Object>> handleException(
            Exception e,
            HttpServletRequest request
    ) {
        log.error("처리되지 않은 오류 path={}", request.getRequestURI(), e);
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(
                        DefaultRes.ApiResponse.builder()
                                .code("E999999")
                                .message("서버 오류가 발생했습니다.")
                                .build()
                );
    }
}
