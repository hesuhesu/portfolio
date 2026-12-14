package com.hanahearing_mobile.point.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 앱 코드별 포인트 잔액 — `mo_point_balance` (앱 코드당 1행) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PointBalance {

	private Long pointBalanceId;
	private Long appCodeId;
	/** mo_app_code.code — balance 최초 INSERT 시 NOT NULL */
	private String code;
	@Builder.Default
	private Long balance = 0L;

	/** null-safe 현재 잔액 */
	public long effectiveBalance() {
		return balance != null ? balance : 0L;
	}

	/** 차감 가능 여부 */
	public boolean canDeduct(long amount) {
		return amount > 0 && effectiveBalance() >= amount;
	}

	/** 적립 — 메모리 잔액 갱신 후 이력 반환 (DB 반영은 Repository 담당) */
	public PointHistory earn(long amount, String purpose, String detail) {
		PointHistory history = PointHistory.forEarn(appCodeId, effectiveBalance(), amount, purpose, detail);
		this.balance = history.getAfterBalance();
		return history;
	}

	/** 차감 — 메모리 잔액 갱신 후 이력 반환 (호출 전 canDeduct 검사 권장) */
	public PointHistory redeem(Long giftCouponId, long amount, String purpose, String detail) {
		PointHistory history =
				PointHistory.forRedeem(appCodeId, giftCouponId, effectiveBalance(), amount, purpose, detail);
		this.balance = history.getAfterBalance();
		return history;
	}

	/** 적립 후 예상 잔액 (DB 반영은 Repository 담당) */
	public long balanceAfterAddition(long amount) {
		if (amount <= 0) {
			throw new IllegalArgumentException("적립 포인트는 0보다 커야 합니다.");
		}
		return effectiveBalance() + amount;
	}

	/** 차감 후 예상 잔액 */
	public long balanceAfterDeduction(long amount) {
		if (!canDeduct(amount)) {
			throw new IllegalArgumentException("포인트 잔액이 부족합니다.");
		}
		return effectiveBalance() - amount;
	}
}
