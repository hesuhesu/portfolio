package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 포인트 증감 이력 — `mo_point_history` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PointHistory {

	private Long pointHistoryId;
	private Long appCodeId;
	/** 기프트 교환 시 발급된 쿠폰 ID — `mo_gift_coupon.gift_coupon_id` 참조 (FK 미정의) */
	private Long giftCouponId;
	private Long beforeBalance;
	private Long afterBalance;
	private Long changedAmount;
	/** 변경 사유 코드·구분 (예: 적립, 교환 차감) */
	private String purpose;
	private String detail;
	private LocalDateTime createdAt;

	/** 적립 이력 생성 — purpose는 EARN, detail은 NOT NULL */
	public static PointHistory forEarn(
			Long appCodeId,
			long beforeBalance,
			long earnAmount,
			String purpose,
			String detail) {
		if (earnAmount <= 0) {
			throw new IllegalArgumentException("적립 금액은 0보다 커야 합니다.");
		}
		long after = beforeBalance + earnAmount;
		return PointHistory.builder()
				.appCodeId(appCodeId)
				.beforeBalance(beforeBalance)
				.afterBalance(after)
				.changedAmount(earnAmount)
				.purpose(requirePurpose(purpose))
				.detail(requireDetail(detail))
				.build();
	}

	/** 기프트 교환(차감) 이력 생성 */
	public static PointHistory forRedeem(
			Long appCodeId,
			Long giftCouponId,
			long beforeBalance,
			long redeemAmount,
			String purpose,
			String detail) {
		if (redeemAmount <= 0) {
			throw new IllegalArgumentException("차감 금액은 0보다 커야 합니다.");
		}
		if (beforeBalance < redeemAmount) {
			throw new IllegalArgumentException("포인트 잔액이 부족합니다.");
		}
		long after = beforeBalance - redeemAmount;
		return PointHistory.builder()
				.appCodeId(appCodeId)
				.giftCouponId(giftCouponId)
				.beforeBalance(beforeBalance)
				.afterBalance(after)
				.changedAmount(-redeemAmount)
				.purpose(requirePurpose(purpose))
				.detail(requireDetail(detail))
				.build();
	}

	/** 이벤트 세부 구분(EMA_COMPLETE 등) + 부가 정보를 detail 한 컬럼에 저장 */
	public static String composeDetail(String category, String supplemental) {
		String cat = category != null ? category.trim() : "";
		String extra = supplemental != null ? supplemental.trim() : "";
		if (cat.isEmpty()) {
			return requireDetail(extra);
		}
		if (extra.isEmpty()) {
			return cat;
		}
		return cat + "|" + extra;
	}

	private static String requirePurpose(String purpose) {
		if (purpose == null || purpose.isBlank()) {
			throw new IllegalArgumentException("purpose는 필수입니다.");
		}
		return purpose.trim();
	}

	private static String requireDetail(String detail) {
		if (detail == null || detail.isBlank()) {
			return "-";
		}
		return detail.trim();
	}

	/** 이력 INSERT 직전 생성 시각 설정 */
	public void markCreatedNow() {
		this.createdAt = LocalDateTime.now();
	}

	/** 증가(적립) 이력인지 */
	public boolean isEarn() {
		return changedAmount != null && changedAmount > 0;
	}

	/** 감소(교환·차감) 이력인지 */
	public boolean isRedeem() {
		return changedAmount != null && changedAmount < 0;
	}
}
