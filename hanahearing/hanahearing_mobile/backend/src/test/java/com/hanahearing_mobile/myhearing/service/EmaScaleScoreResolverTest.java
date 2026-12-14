package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class EmaScaleScoreResolverTest {

	@Test
	@DisplayName("시드 ID 범위 — Y1 704 → 4점")
	void resolve_seedItemId() {
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(704L, 700L, null)).isEqualTo(4);
	}

	@Test
	@DisplayName("선택지 텍스트 선두 숫자 — 비시드 ID 폴백")
	void resolve_textLeadingDigit() {
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(12L, 700L, "3")).isEqualTo(3);
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(null, 400L, "5 (시끄러움)"))
				.isEqualTo(5);
	}

	@Test
	@DisplayName("질문 내 순서(ordinal) — 한글 라벨 DB")
	void resolve_ordinalInQuestion() {
		assertThat(
						EmaScaleScoreResolver.resolveFivePointScore(
								9999L, 700L, "잘 들린다", 4))
				.isEqualTo(4);
		assertThat(
						EmaScaleScoreResolver.resolveFivePointScore(
								8888L, 800L, "보통이다", 3))
				.isEqualTo(3);
	}

	@Test
	@DisplayName("한글 척도 라벨 키워드 폴백")
	void resolve_koreanLabelKeywords() {
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(null, 700L, "잘 들린다"))
				.isEqualTo(4);
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(null, 800L, "보통이다"))
				.isEqualTo(3);
		assertThat(EmaScaleScoreResolver.resolveFivePointScore(null, 400L, "꽤 시끄럽다"))
				.isEqualTo(4);
	}
}
