package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class EmaQ4EnvironmentClassifierTest {

	@Test
	@DisplayName("ordinal 2·조금 시끄럽다 — 소음 환경")
	void noisy_onlySecondOption() {
		assertThat(EmaQ4EnvironmentClassifier.isNoisyEnvironment(2, null, 402L)).isTrue();
		assertThat(EmaQ4EnvironmentClassifier.isNoisyEnvironment(null, "조금 시끄럽다", null))
				.isTrue();

		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(2, null, 402L)).isFalse();
	}

	@Test
	@DisplayName("전혀 시끄럽지 않다·나머지 3개 — 일반 환경")
	void general_quietAndLouderExceptSecond() {
		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(1, "전혀 시끄럽지 않다", null))
				.isTrue();
		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(3, "보통이다", null))
				.isTrue();
		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(4, "꽤 시끄럽다", null))
				.isTrue();
		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(5, "매우 시끄럽다", null))
				.isTrue();
		assertThat(EmaQ4EnvironmentClassifier.isGeneralEnvironment(null, null, 405L)).isTrue();

		assertThat(EmaQ4EnvironmentClassifier.isNoisyEnvironment(4, "꽤 시끄럽다", null))
				.isFalse();
	}
}
