package com.hanahearing_mobile.point.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class PointHistoryTest {

	@Test
	void forEarn_success_setsFieldsAndIsEarn() {
		PointHistory history = PointHistory.forEarn(1L, 200L, 100L, PointPurpose.EARN, "EMA_COMPLETE|detail");

		assertThat(history.getAppCodeId()).isEqualTo(1L);
		assertThat(history.getBeforeBalance()).isEqualTo(200L);
		assertThat(history.getAfterBalance()).isEqualTo(300L);
		assertThat(history.getChangedAmount()).isEqualTo(100L);
		assertThat(history.getGiftCouponId()).isNull();
		assertThat(history.isEarn()).isTrue();
		assertThat(history.isRedeem()).isFalse();
	}

	@Test
	void forEarn_zeroAmount_throws() {
		assertThatThrownBy(() -> PointHistory.forEarn(1L, 0L, 0L, PointPurpose.EARN, "D"))
				.isInstanceOf(IllegalArgumentException.class);
	}

	@Test
	void forRedeem_success_setsNegativeChangedAmount() {
		PointHistory history =
				PointHistory.forRedeem(1L, 99L, 500L, 200L, PointPurpose.EXCHANGE, "GIFT_REDEEM|gift");

		assertThat(history.getGiftCouponId()).isEqualTo(99L);
		assertThat(history.getAfterBalance()).isEqualTo(300L);
		assertThat(history.getChangedAmount()).isEqualTo(-200L);
		assertThat(history.isRedeem()).isTrue();
	}

	@Test
	void forRedeem_zeroAmount_throws() {
		assertThatThrownBy(() -> PointHistory.forRedeem(1L, null, 100L, 0L, PointPurpose.EXCHANGE, "D"))
				.isInstanceOf(IllegalArgumentException.class);
	}

	@Test
	void forRedeem_insufficientBalance_throws() {
		assertThatThrownBy(() -> PointHistory.forRedeem(1L, null, 100L, 200L, PointPurpose.EXCHANGE, "D"))
				.isInstanceOf(IllegalArgumentException.class)
				.hasMessageContaining("부족");
	}

	@Test
	void markCreatedNow_setsCreatedAt() {
		PointHistory history = PointHistory.forEarn(1L, 0L, 10L, PointPurpose.EARN, "D");
		assertThat(history.getCreatedAt()).isNull();

		history.markCreatedNow();

		assertThat(history.getCreatedAt()).isNotNull();
	}
}
