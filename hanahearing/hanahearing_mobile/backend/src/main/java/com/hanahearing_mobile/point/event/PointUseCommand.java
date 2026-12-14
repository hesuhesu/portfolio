package com.hanahearing_mobile.point.event;

/** 포인트 사용(차감) 요청 — 기프트 교환 등 */
public record PointUseCommand(
		Long appCodeId,
		long amount,
		String purpose,
		String detail,
		Long giftCouponId) {
}
