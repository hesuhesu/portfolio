package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 기프트 쿠폰 처리 이력 — `mo_gift_coupon_history` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GiftCouponHistory {

	private Long giftCouponHistoryId;
	private Long giftCouponId;
	/** 처리 담당 사용자 (시스템 처리 시 null) */
	private Long handlingUserId;
	/** 처리 유형 (예: 발급, 사용) */
	private String type;
	private LocalDateTime createdAt;
}
