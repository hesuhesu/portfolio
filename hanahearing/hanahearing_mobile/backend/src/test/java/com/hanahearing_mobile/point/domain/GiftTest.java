package com.hanahearing_mobile.point.domain;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class GiftTest {

	@Test
	void isRedeemableWith_nullOrNonPositivePrice_returnsFalse() {
		Gift nullPrice = Gift.builder().price(null).build();
		Gift zeroPrice = Gift.builder().price(0L).build();

		assertThat(nullPrice.isRedeemableWith(1000)).isFalse();
		assertThat(zeroPrice.isRedeemableWith(1000)).isFalse();
	}

	@Test
	void isRedeemableWith_insufficientBalance_returnsFalse() {
		Gift gift = Gift.builder().price(500L).build();
		assertThat(gift.isRedeemableWith(499)).isFalse();
	}

	@Test
	void isRedeemableWith_sufficientBalance_returnsTrue() {
		Gift gift = Gift.builder().price(500L).build();
		assertThat(gift.isRedeemableWith(500)).isTrue();
		assertThat(gift.isRedeemableWith(600)).isTrue();
	}
}
