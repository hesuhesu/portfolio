package com.hanahearing_mobile.common.exception.failure;

/** API 요청/비즈니스 규칙 1건 실패 — 문구 변경은 toUserMessage()만 */
public record FieldViolation(
		String fieldKey,
		ViolationReason reason,
		String rejectedValue,
		String contextLabel
) {

	/** 사용자에게 보여줄 한 줄 메시지 */
	public String toUserMessage() {
		return switch (reason) {
			case INVALID_FORMAT ->
					"'%s' 값 '%s'의 형식이 올바르지 않습니다."
							.formatted(displayField(), rejectedValue);
			case NOT_FOUND ->
					"%s을(를) 찾을 수 없습니다. (%s)"
							.formatted(displayField(), rejectedValue);
			case REQUIRED_EMPTY ->
					"'%s'은(는) 필수입니다.".formatted(displayField());
			case INSUFFICIENT_BALANCE ->
					"포인트가 부족합니다. (필요: %s, 보유: %s)"
							.formatted(contextLabel, rejectedValue);
		};
	}

	private String displayField() {
		return contextLabel != null ? contextLabel : fieldKey;
	}

	public static FieldViolation invalidFormat(String fieldKey, String value) {
		return new FieldViolation(fieldKey, ViolationReason.INVALID_FORMAT, value, null);
	}

	public static FieldViolation notFound(String fieldKey, String id) {
		return new FieldViolation(fieldKey, ViolationReason.NOT_FOUND, id, null);
	}

	public static FieldViolation requiredEmpty(String fieldKey) {
		return new FieldViolation(fieldKey, ViolationReason.REQUIRED_EMPTY, null, null);
	}

	public static FieldViolation insufficientBalance(String required, String available) {
		return new FieldViolation(
				"point",
				ViolationReason.INSUFFICIENT_BALANCE,
				available,
				required);
	}
}
