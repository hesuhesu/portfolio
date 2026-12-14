package com.hanahearing_mobile.common.exception.failure;

import java.util.List;

/** 다건 검증 실패 — 요약 message + result용 목록 */
public class ValidationFailure {

	private final List<FieldViolation> violations;

	public ValidationFailure(List<FieldViolation> violations) {
		if (violations.isEmpty()) {
			throw new IllegalArgumentException("violations must not be empty");
		}
		this.violations = List.copyOf(violations);
	}

	public List<FieldViolation> violations() {
		return violations;
	}

	/** 토스트용 요약 — 1건이면 상세, N건이면 "외 N-1건" */
	public String toSummaryMessage() {
		if (violations.size() == 1) {
			return violations.get(0).toUserMessage();
		}
		return violations.get(0).toUserMessage()
				+ " 외 " + (violations.size() - 1) + "건";
	}
}
