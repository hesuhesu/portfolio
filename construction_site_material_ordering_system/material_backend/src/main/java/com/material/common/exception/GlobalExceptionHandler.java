package com.material.common.exception;

import com.material.common.DefaultRes;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
}
