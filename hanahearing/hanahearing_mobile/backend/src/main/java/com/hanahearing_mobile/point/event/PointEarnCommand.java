package com.hanahearing_mobile.point.event;

/** 포인트 적립 요청 — 타 도메인에서 ApplicationEventPublisher로 발행 */
public record PointEarnCommand(
		Long appCodeId,
		long amount,
		String purpose,
		String detail) {
}
