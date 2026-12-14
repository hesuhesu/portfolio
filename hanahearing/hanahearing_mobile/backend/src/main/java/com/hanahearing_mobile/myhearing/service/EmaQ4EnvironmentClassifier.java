package com.hanahearing_mobile.myhearing.service;

/** Q4 소음 척도 → 말소리 이해 일반/소음 환경 분류 */
public final class EmaQ4EnvironmentClassifier {

	private EmaQ4EnvironmentClassifier() {}

	/**
	 * 소음 환경 — Q4 「조금 시끄럽다」(질문 내 ordinal 2).
	 * <p>일반 환경은 전혀 시끄럽지 않다 + 나머지 3개(ordinal 1,3,4,5).
	 */
	public static boolean isNoisyEnvironment(
			Integer q4ScaleOrdinal, String q4ItemText, Long q4ItemId) {
		if (matchesLabel(q4ItemText, "조금 시끄럽")) {
			return true;
		}
		Integer ordinal = resolveOrdinal(q4ScaleOrdinal, q4ItemId);
		return ordinal != null && ordinal == 2;
	}

	/** 일반 환경 — 유효 Q4 응답 중 소음 환경이 아닌 경우 */
	public static boolean isGeneralEnvironment(
			Integer q4ScaleOrdinal, String q4ItemText, Long q4ItemId) {
		if (q4ItemId == null
				&& (q4ScaleOrdinal == null || q4ScaleOrdinal < 1 || q4ScaleOrdinal > 5)
				&& (q4ItemText == null || q4ItemText.isBlank())) {
			return false;
		}
		return !isNoisyEnvironment(q4ScaleOrdinal, q4ItemText, q4ItemId);
	}

	private static Integer resolveOrdinal(Integer q4ScaleOrdinal, Long q4ItemId) {
		if (q4ScaleOrdinal != null && q4ScaleOrdinal >= 1 && q4ScaleOrdinal <= 5) {
			return q4ScaleOrdinal;
		}
		return EmaScaleScoreResolver.resolveFivePointScore(q4ItemId, 400L, null);
	}

	private static boolean matchesLabel(String text, String needle) {
		return text != null && !text.isBlank() && text.contains(needle);
	}
}
