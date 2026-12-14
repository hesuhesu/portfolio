package com.hanahearing.customer.service.servicejourney.reconcile;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.domain.Audiogram;
import java.time.LocalDate;
import java.util.List;
import java.util.OptionalDouble;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/** PTA·마스킹·WRS/SRS reconcile 판정 헬퍼 단위 검증 */
class ServiceJourneyAudiogramRuleSupportTest {

	/** 11슬롯: 500=인덱스2, 1000=4, 2000=6, 4000=8 에만 값 */
	private static String clickFourFreq(String v500, String v1000, String v2000, String v4000) {
		String[] p = new String[11];
		for (int i = 0; i < 11; i++) {
			p[i] = "";
		}
		p[2] = v500;
		p[4] = v1000;
		p[6] = v2000;
		p[8] = v4000;
		return String.join(",", p);
	}

	@Test
	@DisplayName("PTA 가중 평균 — 네 주파수 모두 있을 때만 값 존재")
	void ptaWeightedAvg_onlyWhenComplete() {
		String full = clickFourFreq("10", "20", "30", "40");
		OptionalDouble avg = ServiceJourneyAudiogramRuleSupport.ptaWeightedAvgAc(full);
		assertThat(avg).isPresent();
		// (10 + 40 + 60 + 40) / 6 = 150/6 = 25
		assertThat(avg.getAsDouble()).isEqualTo(25.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.ptaWeightedAvgAc(",,,,,,,,,")).isEmpty();
	}

	@Test
	@DisplayName("기도 PTA 차이 40 이상 — 마스킹 없으면 실패, 있으면 통과")
	void acMaskingPtaGap_requiresMaskingOrRemark() {
		Audiogram a = new Audiogram();
		// R 평균 0, L 평균 50 → 차이 50
		a.setRClick(clickFourFreq("0", "0", "0", "0"));
		a.setLClick(clickFourFreq("50", "50", "50", "50"));
		assertThat(
						ServiceJourneyAudiogramRuleSupport.acMaskingPtaGapSatisfied(
								a, ServiceJourneyAudiogramRuleSupport.PTA_INTER_EAR_GAP_DB))
				.isFalse();
		a.setRClickMasking("10,,,,,,,,,");
		assertThat(
						ServiceJourneyAudiogramRuleSupport.acMaskingPtaGapSatisfied(
								a, ServiceJourneyAudiogramRuleSupport.PTA_INTER_EAR_GAP_DB))
				.isTrue();
	}

	@Test
	@DisplayName("WRS — 좌우 어음·소음 score 4필드가 모두 있어야 함")
	void wrsRule_requiresAllFourScores() {
		Audiogram a = new Audiogram();
		a.setRWrsSpeechScore(25.0);
		a.setLWrsSpeechScore(25.0);
		a.setRWrsNoiseScore(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.wrsRuleSatisfied(a, 20)).isFalse();
		a.setLWrsNoiseScore(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.wrsRuleSatisfied(a, 20)).isTrue();
	}

	@Test
	@DisplayName("WRS — 어음 speech 20 미만 귀는 SRS 문장인지도(rSrs/lSrs) 필수")
	void wrsRule_requiresSrsSentenceWhenSpeechLow() {
		Audiogram a = new Audiogram();
		a.setRWrsSpeechScore(15.0);
		a.setLWrsSpeechScore(25.0);
		a.setRWrsNoiseScore(1.0);
		a.setLWrsNoiseScore(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.wrsRuleSatisfied(a, 20)).isFalse();
		a.setRSrs(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.wrsRuleSatisfied(a, 20)).isTrue();
	}

	@Test
	@DisplayName("SRS — 문장·소음 score·level 좌우 6필드가 모두 0 초과일 때만 통과")
	void srsRule_requiresAllSixFields() {
		Audiogram a = new Audiogram();
		assertThat(ServiceJourneyAudiogramRuleSupport.srsRuleSatisfied(a, 20)).isFalse();
		a.setRSrs(1.0);
		a.setLSrs(1.0);
		a.setRSrsNoiseScore(1.0);
		a.setLSrsNoiseScore(1.0);
		a.setRSrsNoiseLv(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.srsRuleSatisfied(a, 20)).isFalse();
		a.setLSrsNoiseLv(1.0);
		assertThat(ServiceJourneyAudiogramRuleSupport.srsRuleSatisfied(a, 20)).isTrue();
	}

	@Test
	@DisplayName("최신 검사 기준 과거 1년 내 다른 검사 + 최소 2건이면 통과")
	void hasAtLeastTwoAudiogramsWithinOneYearFromLatest_true() {
		Audiogram latest = new Audiogram();
		latest.setInspectDt(LocalDate.of(2026, 4, 10));
		Audiogram prev = new Audiogram();
		prev.setInspectDt(LocalDate.of(2025, 6, 1));

		assertThat(
						ServiceJourneyAudiogramRuleSupport
								.hasAtLeastTwoAudiogramsWithinOneYearFromLatest(
										List.of(latest, prev)))
				.isTrue();
	}

	@Test
	@DisplayName("최신 검사 기준 과거 1년 내 다른 검사 없으면 실패")
	void hasAtLeastTwoAudiogramsWithinOneYearFromLatest_false() {
		Audiogram latest = new Audiogram();
		latest.setInspectDt(LocalDate.of(2026, 4, 10));
		Audiogram old = new Audiogram();
		old.setInspectDt(LocalDate.of(2024, 12, 31));

		assertThat(
						ServiceJourneyAudiogramRuleSupport
								.hasAtLeastTwoAudiogramsWithinOneYearFromLatest(
										List.of(latest, old)))
				.isFalse();
	}
}
