package com.hanahearing.common;


import lombok.Data;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

@Data
public class DefaultRes {

	public static ResponseEntity build() {
		return build(null);
	}

	public static <T> ResponseEntity<T> build(T obj) {
		Map<String, Object> map = new HashMap<>();
		map.put("code", "0000");
		map.put("message", "Success");
		map.put("result", obj);
		return ResponseEntity.ok((T) map);
	}

	public static <T> ResponseEntity<T> build(T obj, String msg) {
		Map<String, Object> map = new HashMap<>();
		map.put("code", "0000");
		map.put("message", msg);
		map.put("result", obj);
		return ResponseEntity.ok((T) map);
	}

	public static <T> ResponseEntity<T> build(T obj, String msg, String code) {
		Map<String, Object> map = new HashMap<>();
		map.put("code", code);
		map.put("message", msg);
		map.put("result", obj);
		return ResponseEntity.ok((T) map);
	}

	public static <T> ResponseEntity<T> buildWithCookie(T obj, String cookieValue, boolean useCookie) {
		Map<String, Object> map = new HashMap<>();
		map.put("code", "0000");
		map.put("message", "Success");
		map.put("result", obj);

		HttpHeaders headers = new HttpHeaders();

		// useCookie가 true이고 쿠키 값이 있는 경우에만 쿠키 세팅
		if (useCookie && cookieValue != null && !cookieValue.isEmpty()) {
			ResponseCookie cookie = ResponseCookie.from("hanahearing_refreshToken", cookieValue)
					.httpOnly(true)
					.secure(true)
					.path("/")
					.maxAge(Duration.ofDays(30)) // 리프레시 JWT 유효기간(30일)과 동일
					.sameSite("None")
					.build();

			headers.add(HttpHeaders.SET_COOKIE, cookie.toString());
		}

		return new ResponseEntity<>((T) map, headers, HttpStatus.OK);
	}


	public static ResponseEntity buildCreateMsg() {
		return build(null, "등록되었습니다.");
	}

	public static <T> ResponseEntity<T> buildCreateMsg(T obj) {
		return build(obj, "등록되었습니다.");
	}

	/**
	 * 기본 성공 메시지에 부가 안내(extraMsg)를 붙인다.
	 * extraMsg가 null/공백이면 줄바꿈 없이 baseMsg만 반환한다.
	 */
	public static String withExtraMsg(String baseMsg, String extraMsg) {
		if (extraMsg == null || extraMsg.isBlank()) {
			return baseMsg;
		}
		return baseMsg + "\n" + extraMsg;
	}

	/**
	 * 등록 성공 메시지에 부가 안내를 붙인다.
	 * extraMsg가 null/공백이면 줄바꿈·빈 줄 없이 "등록되었습니다."만 반환한다.
	 */
	public static <T> ResponseEntity<T> buildCreateExtraMsg(T obj, String extraMsg) {
		return build(obj, withExtraMsg("등록되었습니다.", extraMsg));
	}

	public static ResponseEntity buildUpdateMsg() {
		return build(null, "수정되었습니다.");
	}

	public static <T> ResponseEntity<T> buildUpdateMsg(T obj) {
		return build(obj, "수정되었습니다.");
	}

	/**
	 * 수정 성공 메시지에 부가 안내를 붙인다.
	 * extraMsg가 null/공백이면 줄바꿈·빈 줄 없이 "수정되었습니다."만 반환한다.
	 */
	public static ResponseEntity buildUpdateExtraMsg(String extraMsg) {
		return build(null, withExtraMsg("수정되었습니다.", extraMsg));
	}

	public static <T> ResponseEntity<T> buildUpdateExtraMsg(T obj, String extraMsg) {
		return build(obj, withExtraMsg("수정되었습니다.", extraMsg));
	}

	public static ResponseEntity buildSaveMsg() {
		return build(null, "저장되었습니다.");
	}

	public static <T> ResponseEntity<T> buildSaveMsg(T obj) {
		return build(obj, "저장되었습니다.");
	}

	public static ResponseEntity buildDeleteMsg() {
		return build(null, "삭제되었습니다.");
	}
}
