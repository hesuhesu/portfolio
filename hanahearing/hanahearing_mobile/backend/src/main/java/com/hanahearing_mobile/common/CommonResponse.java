package com.hanahearing_mobile.common;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.http.ResponseEntity;

/** API 공통 응답 래퍼 — code/message/result (성공·에러 부가정보 모두 result) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CommonResponse<T> {

	public static final String SUCCESS_CODE = "0000";
	public static final String SUCCESS_MESSAGE = "Success";

	private String code;
	private String message;
	private T result;

	public static <T> ResponseEntity<CommonResponse<T>> success(T result) {
		return ResponseEntity.ok(CommonResponse.<T>builder()
				.code(SUCCESS_CODE)
				.message(SUCCESS_MESSAGE)
				.result(result)
				.build());
	}

	public static <T> ResponseEntity<CommonResponse<T>> success(T result, String message) {
		return ResponseEntity.ok(CommonResponse.<T>builder()
				.code(SUCCESS_CODE)
				.message(message)
				.result(result)
				.build());
	}

	public static ResponseEntity<CommonResponse<Void>> successMessage(String message) {
		return ResponseEntity.ok(CommonResponse.<Void>builder()
				.code(SUCCESS_CODE)
				.message(message)
				.build());
	}

	public static ResponseEntity<CommonResponse<Void>> buildCreateMsg() {
		return successMessage("등록되었습니다.");
	}

	public static <T> ResponseEntity<CommonResponse<T>> buildCreateMsg(T result) {
		return success(result, "등록되었습니다.");
	}

	public static ResponseEntity<CommonResponse<Void>> buildUpdateMsg() {
		return successMessage("수정되었습니다.");
	}

	public static <T> ResponseEntity<CommonResponse<T>> buildUpdateMsg(T result) {
		return success(result, "수정되었습니다.");
	}

	public static ResponseEntity<CommonResponse<Void>> buildSaveMsg() {
		return successMessage("저장되었습니다.");
	}

	public static <T> ResponseEntity<CommonResponse<T>> buildSaveMsg(T result) {
		return success(result, "저장되었습니다.");
	}

	public static ResponseEntity<CommonResponse<Void>> buildDeleteMsg() {
		return successMessage("삭제되었습니다.");
	}
}
