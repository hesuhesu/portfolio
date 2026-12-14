package com.hanahearing_mobile.point.domain;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class GiftCouponTest {

	private static final LocalDateTime NOW = LocalDateTime.of(2026, 6, 18, 12, 0);

	@Test
	void isUsed_whenUsedAtSet_returnsTrue() {
		GiftCoupon coupon = GiftCoupon.builder().usedAt(NOW).build();
		assertThat(coupon.isUsed()).isTrue();
		assertThat(coupon.isAvailableAt(NOW)).isFalse();
	}

	@Test
	void isExpiredAt_pastExpiry_returnsTrue() {
		GiftCoupon coupon =
				GiftCoupon.builder().expiredAt(NOW.minusHours(1)).build();
		assertThat(coupon.isExpiredAt(NOW)).isTrue();
	}

	@Test
	void isExpiredAt_nullExpiry_returnsFalse() {
		GiftCoupon coupon = GiftCoupon.builder().expiredAt(null).build();
		assertThat(coupon.isExpiredAt(NOW)).isFalse();
	}

	@Test
	void isExpiredAt_exactExpiry_returnsTrue() {
		GiftCoupon coupon = GiftCoupon.builder().expiredAt(NOW).build();
		assertThat(coupon.isExpiredAt(NOW)).isTrue();
	}

	@Test
	void isAvailableAt_unusedAndNotExpired_returnsTrue() {
		GiftCoupon coupon =
				GiftCoupon.builder().expiredAt(NOW.plusDays(1)).build();
		assertThat(coupon.isAvailableAt(NOW)).isTrue();
	}
}
