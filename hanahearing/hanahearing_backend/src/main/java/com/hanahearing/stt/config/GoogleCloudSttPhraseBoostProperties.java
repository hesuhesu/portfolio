package com.hanahearing.stt.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

/** Google STT Phrase Boost(SpeechAdaptation) — txt 파일 기반. */
@Data
@ConfigurationProperties(prefix = "google.cloud.stt-phrase-boost")
public class GoogleCloudSttPhraseBoostProperties {

	private boolean enabled = true;

	/** phrase별 boost 미지정 시 (Google 허용: 0 초과 ~ 20). */
	private float defaultBoost = 10.0f;

	/** 인식 요청에 넣을 phrase 상한 */
	private int maxPhrases = 1200;

	/** phrase 목록 txt. 한 줄 = phrase, 선택 phrase|boost */
	private String phrasesFile = "classpath:stt/stt-phrase-boost.txt";

	@Data
	public static class PhraseEntry {
		private String value;
		private Float boost;
	}
}
