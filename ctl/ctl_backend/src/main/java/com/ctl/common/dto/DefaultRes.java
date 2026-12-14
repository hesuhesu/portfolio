package com.ctl.common.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.http.ResponseEntity;

@Data
@AllArgsConstructor
@Builder
public class DefaultRes {
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ApiResponse<T> {

        private String code;
        private String message;
        private T result;
    }

    public static ResponseEntity<ApiResponse<Void>> build() {
        return build(null);
    }

    public static <T> ResponseEntity<ApiResponse<T>> build(T obj) {
        return ResponseEntity.ok(
                ApiResponse.<T>builder()
                        .code("0000")
                        .message("Success")
                        .result(obj)
                        .build()
        );
    }

    public static <T> ResponseEntity<ApiResponse<T>> build(T obj, String msg) {
        return ResponseEntity.ok(
                ApiResponse.<T>builder()
                        .code("0000")
                        .message(msg)
                        .result(obj)
                        .build()
        );
    }

    public static <T> ResponseEntity<ApiResponse<T>> build(T obj, String msg, String code) {
        return ResponseEntity.ok(
                ApiResponse.<T>builder()
                        .code(code)
                        .message(msg)
                        .result(obj)
                        .build()
        );
    }

    // 편의 메서드들
    public static ResponseEntity<ApiResponse<Void>> buildCreateMsg() {
        return build(null, "등록되었습니다.");
    }

    public static <T> ResponseEntity<ApiResponse<T>> buildCreateMsg(T obj) {
        return build(obj, "등록되었습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildUpdateMsg() {
        return build(null, "수정되었습니다.");
    }

    public static <T> ResponseEntity<ApiResponse<T>> buildUpdateMsg(T obj) {
        return build(obj, "수정되었습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildSaveMsg() {
        return build(null, "저장되었습니다.");
    }

    public static <T> ResponseEntity<ApiResponse<T>> buildSaveMsg(T obj) {
        return build(obj, "저장되었습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildDeleteMsg() {
        return build(null, "삭제되었습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildSuccess() {
        return build(null, "정상 처리되었습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildFailed() {
        return build(null, "처리 중 오류가 발생했습니다.");
    }

    public static ResponseEntity<ApiResponse<Void>> buildError(String message) {
        return build(null, message, "E403");
    }

    public static ResponseEntity<ApiResponse<Void>> buildError(String message, String code) {
        return build(null, message, code);
    }
}
