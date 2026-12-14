package com.hanahearing_mobile.myhearing.service;

/** EMA Q1·착용 분기 응답으로 착용 여부 판별 */
public final class EmaWearingPathDetector {

	/** 시드 정본 — Q1 「아니오」(운영 DB는 item ID·텍스트로 판별) */
	private static final long Q1_NOT_WEARING_ITEM_ID_SEED = 102L;

	private EmaWearingPathDetector() {}

	public static boolean isWearingPath(
			Long q1ItemId,
			Long q2ItemId,
			Long q3ItemId,
			Long q4ItemId,
			Long y1ItemId,
			Long y2ItemId) {
		return isWearingPath(q1ItemId, null, q2ItemId, q3ItemId, q4ItemId, y1ItemId, y2ItemId);
	}

	/** 착용 분기(Q2~Y2) 응답이 있으면 착용 경로 */
	public static boolean isWearingPath(
			Long q1ItemId,
			String q1ItemText,
			Long q2ItemId,
			Long q3ItemId,
			Long q4ItemId,
			Long y1ItemId,
			Long y2ItemId) {
		if (hasWearingBranchAnswer(q2ItemId, q3ItemId, q4ItemId, y1ItemId, y2ItemId)) {
			return true;
		}
		if (isExplicitNotWearing(q1ItemId, q1ItemText)) {
			return false;
		}
		return q1ItemId != null;
	}

	/** 말소리 이해 집계 — Q4·Y1이 있으면 착용 경로 */
	public static boolean isWearingForSpeech(Long q1ItemId, Long q4ItemId, Long y1ItemId) {
		return isWearingForSpeech(q1ItemId, null, q4ItemId, y1ItemId);
	}

	public static boolean isWearingForSpeech(
			Long q1ItemId, String q1ItemText, Long q4ItemId, Long y1ItemId) {
		if (q4ItemId != null && y1ItemId != null) {
			return true;
		}
		return isWearingPath(q1ItemId, q1ItemText, null, null, q4ItemId, y1ItemId, null);
	}

	private static boolean hasWearingBranchAnswer(
			Long q2ItemId, Long q3ItemId, Long q4ItemId, Long y1ItemId, Long y2ItemId) {
		return q2ItemId != null
				|| q3ItemId != null
				|| q4ItemId != null
				|| y1ItemId != null
				|| y2ItemId != null;
	}

	private static boolean isExplicitNotWearing(Long q1ItemId, String q1ItemText) {
		if (q1ItemId != null && q1ItemId.longValue() == Q1_NOT_WEARING_ITEM_ID_SEED) {
			return true;
		}
		if (q1ItemText == null || q1ItemText.isBlank()) {
			return false;
		}
		String text = q1ItemText.trim();
		return text.contains("아니")
				|| text.contains("미착용")
				|| text.contains("착용하지")
				|| text.contains("안 하")
				|| text.contains("안하");
	}
}
