package com.hanahearing.customer.service.callai.support;

/** callai 패키지 공통 null-safe 문자열 처리 */
public final class CallAiStrings {

	private CallAiStrings() {
	}

	public static String emptyIfNull(String value) {
		return value == null ? "" : value;
	}
}
