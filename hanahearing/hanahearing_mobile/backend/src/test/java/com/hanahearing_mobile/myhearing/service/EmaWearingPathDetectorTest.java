package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class EmaWearingPathDetectorTest {

	@Test
	@DisplayName("운영 DB Q1 텍스트 — 예/아니오")
	void wearing_productionQ1Text() {
		assertThat(
						EmaWearingPathDetector.isWearingPath(
								14L, "예", null, null, null, null, null))
				.isTrue();
		assertThat(
						EmaWearingPathDetector.isWearingPath(
								15L, "아니오", null, null, null, null, null))
				.isFalse();
	}

	@Test
	@DisplayName("Q1=101 — 착용")
	void wearing_explicitYes() {
		assertThat(EmaWearingPathDetector.isWearingPath(101L, null, null, null, null, null))
				.isTrue();
	}

	@Test
	@DisplayName("Q1=102 — 미착용")
	void notWearing_explicitNo() {
		assertThat(EmaWearingPathDetector.isWearingPath(102L, null, null, null, null, null))
				.isFalse();
	}

	@Test
	@DisplayName("Q1 누락·Y1 있음 — 착용 경로로 간주")
	void wearing_inferredFromY1() {
		assertThat(EmaWearingPathDetector.isWearingPath(null, null, null, null, 704L, null))
				.isTrue();
	}

	@Test
	@DisplayName("Q4·Y1만 있어도 말소리 집계 대상")
	void speech_wearingFromQ4AndY1() {
		assertThat(EmaWearingPathDetector.isWearingForSpeech(null, 402L, 704L)).isTrue();
	}
}
