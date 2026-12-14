package com.hanahearing.common.utils;

import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;

/**
 * 현재 HTTP 요청 스코프에 값을 임시 저장/조회한다.
 * (예: 메뉴 SMS soft-fail 안내 문구를 성공 응답에 실어 올리기)
 * 요청 스코프가 없으면(배치·스케줄) set/get은 no-op / null.
 */
public class RequestContext {

	/** 현재 요청 스코프에 데이터 저장 (요청 없으면 무시) */
	public static void set(String key, Object value) {
		RequestAttributes attrs = RequestContextHolder.getRequestAttributes();
		if (attrs != null) {
			attrs.setAttribute(key, value, RequestAttributes.SCOPE_REQUEST);
		}
	}

	/** 현재 요청 스코프에서 데이터 조회 (없으면 null) */
	@SuppressWarnings("unchecked")
	public static <T> T get(String key) {
		RequestAttributes attrs = RequestContextHolder.getRequestAttributes();
		if (attrs != null) {
			return (T) attrs.getAttribute(key, RequestAttributes.SCOPE_REQUEST);
		}
		return null;
	}
}
