package com.hanahearing_mobile.myhearing.service;

/** EMA 5점 척도 선택지 → 1~5 점수 (질문 내 순서·시드 ID·텍스트) */
public final class EmaScaleScoreResolver {

	private EmaScaleScoreResolver() {}

	/** 질문 내 선택지 순서(1~5) 우선 — 한글 라벨·비시드 ID 대응 */
	public static Integer resolveFivePointScore(
			Long itemId, long baseId, String itemText, Integer ordinalInQuestion) {
		if (ordinalInQuestion != null && ordinalInQuestion >= 1 && ordinalInQuestion <= 5) {
			return ordinalInQuestion;
		}
		if (itemId != null && itemId >= baseId + 1 && itemId <= baseId + 5) {
			return (int) (itemId - baseId);
		}
		Integer fromDigit = parseLeadingScaleDigit(itemText);
		if (fromDigit != null) {
			return fromDigit;
		}
		return parseKoreanScaleLabel(itemText);
	}

	public static Integer resolveFivePointScore(Long itemId, long baseId, String itemText) {
		return resolveFivePointScore(itemId, baseId, itemText, null);
	}

	private static Integer parseLeadingScaleDigit(String text) {
		if (text == null || text.isBlank()) {
			return null;
		}
		char first = text.trim().charAt(0);
		if (first >= '1' && first <= '5') {
			return first - '0';
		}
		return null;
	}

	/** 운영 DB 한글 척도 라벨 폴백 (선두 숫자·시드 ID 없을 때) */
	private static Integer parseKoreanScaleLabel(String text) {
		if (text == null || text.isBlank()) {
			return null;
		}
		String normalized = text.trim();
		if (containsAny(normalized, "매우 어려", "매우 힘들", "많이 필요")) {
			return 5;
		}
		if (containsAny(normalized, "어렵", "힘들")) {
			return 4;
		}
		if (containsAny(normalized, "보통", "적당", "중간")) {
			return 3;
		}
		if (containsAny(normalized, "쉽", "거의 없", "별로 없", "적게")) {
			return 2;
		}
		if (containsAny(normalized, "매우 잘", "매우 만족", "거의 다 들", "대부분 들")) {
			return 5;
		}
		if (containsAny(normalized, "잘 들린", "잘 들렸", "잘 들음", "만족")) {
			return 4;
		}
		if (containsAny(normalized, "잘 안 들", "거의 안 들", "안 들림", "잘 안들")) {
			return 1;
		}
		if (containsAny(normalized, "매우 시끄", "아주 시끄")) {
			return 5;
		}
		if (containsAny(normalized, "꽤 시끄", "꽤 시끄럽", "많이 시끄", "시끄럽")) {
			return 4;
		}
		if (containsAny(normalized, "조용", "약간 시끄")) {
			return 2;
		}
		return null;
	}

	private static boolean containsAny(String text, String... needles) {
		for (String needle : needles) {
			if (text.contains(needle)) {
				return true;
			}
		}
		return false;
	}
}
