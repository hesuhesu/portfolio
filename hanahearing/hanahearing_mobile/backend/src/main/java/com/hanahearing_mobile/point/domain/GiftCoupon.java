package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 포인트 교환으로 발급된 기프트 쿠폰 — `mo_gift_coupon` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GiftCoupon {

	private Long giftCouponId;
	private Long appCodeId;
	private Long giftId;
	/** 쿠폰 고유 코드 (UK) */
	private String code;
	private LocalDateTime usedAt;
	/** 유효 종료 시각 (미설정이면 만료 없음) */
	private LocalDateTime expiredAt;
	private LocalDateTime createdAt;

	/** 사용 완료 여부 */
	public boolean isUsed() {
		return usedAt != null;
	}

	/** 기준 시각 기준 만료 여부 */
	public boolean isExpiredAt(LocalDateTime at) {
		return expiredAt != null && !at.isBefore(expiredAt);
	}

	/** 미사용·미만료 상태인지 */
	public boolean isAvailableAt(LocalDateTime at) {
		return !isUsed() && !isExpiredAt(at);
	}
}
