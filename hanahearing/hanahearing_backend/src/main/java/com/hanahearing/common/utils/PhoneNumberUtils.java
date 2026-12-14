package com.hanahearing.common.utils;

/** 전화번호 비교/검색 키 생성을 위한 공통 유틸. */
public final class PhoneNumberUtils {

	private PhoneNumberUtils() {
	}

	/** null/공백/특수문자를 정리해 숫자만 남긴다. */
	public static String normalizeDigitsOnly(String raw) {
		if (raw == null || raw.isBlank()) {
			return null;
		}
		String normalized = raw.replaceAll("\\D", "");
		return normalized.isBlank() ? null : normalized;
	}
}
