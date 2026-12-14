package com.hanahearing_mobile.myhearing.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 청취기록(EMA) — 최근 30일 착용 중 말소리 이해 능력 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SpeechUnderstandingResponse {

	private SpeechEnvironmentMetric general;
	private SpeechEnvironmentMetric noisy;

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class SpeechEnvironmentMetric {
		/** (Y1 평균 / 5) × 100 — 반올림. 기록 0건이면 null */
		private Integer percent;
		private Integer recordCount;
		/** 직전 30일 대비 변화량. 이전 기간 데이터 없으면 null */
		private Integer improvementPercent;
	}
}
