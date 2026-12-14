package com.hanahearing_mobile.point.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class PointBalanceTest {

	@Test
	void effectiveBalance_nullBalance_returnsZero() {
		PointBalance balance = PointBalance.builder().balance(null).build();
		assertThat(balance.effectiveBalance()).isZero();
	}

	@Test
	void canDeduct_nonPositiveAmount_returnsFalse() {
		PointBalance balance = PointBalance.builder().balance(100L).build();
		assertThat(balance.canDeduct(0)).isFalse();
		assertThat(balance.canDeduct(-1)).isFalse();
	}

	@Test
	void canDeduct_insufficientBalance_returnsFalse() {
		PointBalance balance = PointBalance.builder().balance(50L).build();
		assertThat(balance.canDeduct(100)).isFalse();
	}

	@Test
	void canDeduct_sufficientBalance_returnsTrue() {
		PointBalance balance = PointBalance.builder().balance(100L).build();
		assertThat(balance.canDeduct(100)).isTrue();
	}

	@Test
	void earn_updatesBalanceAndReturnsHistory() {
		PointBalance balance =
				PointBalance.builder().appCodeId(1L).balance(200L).build();

		PointHistory history = balance.earn(100, PointPurpose.EARN, "EMA_COMPLETE|emaId=1");

		assertThat(balance.getBalance()).isEqualTo(300L);
		assertThat(history.getChangedAmount()).isEqualTo(100L);
		assertThat(history.getAfterBalance()).isEqualTo(300L);
		assertThat(history.isEarn()).isTrue();
	}

	@Test
	void redeem_updatesBalanceAndReturnsHistory() {
		PointBalance balance =
				PointBalance.builder().appCodeId(1L).balance(200L).build();

		PointHistory history = balance.redeem(99L, 50, PointPurpose.EXCHANGE, "GIFT_REDEEM|giftId=1");

		assertThat(balance.getBalance()).isEqualTo(150L);
		assertThat(history.getChangedAmount()).isEqualTo(-50L);
		assertThat(history.getGiftCouponId()).isEqualTo(99L);
		assertThat(history.isRedeem()).isTrue();
	}

	@Test
	void balanceAfterAddition_zeroAmount_throws() {
		PointBalance balance = PointBalance.builder().balance(100L).build();
		assertThatThrownBy(() -> balance.balanceAfterAddition(0))
				.isInstanceOf(IllegalArgumentException.class)
				.hasMessageContaining("0보다 커야");
	}

	@Test
	void balanceAfterDeduction_insufficientBalance_throws() {
		PointBalance balance = PointBalance.builder().balance(50L).build();
		assertThatThrownBy(() -> balance.balanceAfterDeduction(100))
				.isInstanceOf(IllegalArgumentException.class)
				.hasMessageContaining("부족");
	}
}
