package com.straumann.common.exception;

import com.straumann.common.DefaultRes;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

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
}
