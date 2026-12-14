package com.hanahearing_mobile.point.domain;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class GiftFileTest {

	@Test
	void hasFileUrl_blankOrNull_returnsFalse() {
		assertThat(GiftFile.builder().fileUrl(null).build().hasFileUrl()).isFalse();
		assertThat(GiftFile.builder().fileUrl("  ").build().hasFileUrl()).isFalse();
	}

	@Test
	void hasFileUrl_nonBlank_returnsTrue() {
		assertThat(GiftFile.builder().fileUrl("/path/img.png").build().hasFileUrl()).isTrue();
	}
}
