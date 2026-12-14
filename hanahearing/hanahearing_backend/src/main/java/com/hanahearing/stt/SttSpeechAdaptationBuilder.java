package com.hanahearing.stt;

import com.google.cloud.speech.v2.PhraseSet;
import com.google.cloud.speech.v2.RecognitionConfig;
import com.google.cloud.speech.v2.SpeechAdaptation;
import com.hanahearing.stt.config.GoogleCloudSttPhraseBoostProperties;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/** txt phrase 목록 → Google SpeechAdaptation(Phrase Boost). */
@Component
@RequiredArgsConstructor
@Slf4j
public class SttSpeechAdaptationBuilder {

	private static final float MIN_BOOST = 0.0f;
	private static final float MAX_BOOST = 20.0f;

	private final GoogleCloudSttPhraseBoostProperties phraseBoostProperties;
	private final SttPhraseBoostPhraseLoader phraseLoader;

	public Optional<SpeechAdaptation> buildAdaptation() {
		if (!phraseBoostProperties.isEnabled()) {
			return Optional.empty();
		}

		int maxPhrases = phraseBoostProperties.getMaxPhrases();
		PhraseSet.Builder phraseSetBuilder = PhraseSet.newBuilder();
		int skipped = 0;
		int truncated = 0;
		for (GoogleCloudSttPhraseBoostProperties.PhraseEntry entry : phraseLoader.loadPhrases()) {
			if (phraseSetBuilder.getPhrasesCount() >= maxPhrases) {
				truncated++;
				continue;
			}
			if (entry == null || !StringUtils.hasText(entry.getValue())) {
				skipped++;
				continue;
			}
			String value = entry.getValue().trim();
			float boost = resolveBoost(entry.getBoost());
			phraseSetBuilder.addPhrases(
					PhraseSet.Phrase.newBuilder()
							.setValue(value)
							.setBoost(boost)
							.build()
			);
		}

		if (phraseSetBuilder.getPhrasesCount() == 0) {
			if (skipped > 0) {
				log.warn("[stt-phrase-boost] enabled but no valid phrases (skipped={})", skipped);
			}
			return Optional.empty();
		}

		SpeechAdaptation adaptation = SpeechAdaptation.newBuilder()
				.addPhraseSets(
						SpeechAdaptation.AdaptationPhraseSet.newBuilder()
								.setInlinePhraseSet(phraseSetBuilder.build())
								.build()
				)
				.build();

		log.info("[stt-phrase-boost] adaptation built. phraseCount={}, skipped={}, truncated={}",
				phraseSetBuilder.getPhrasesCount(), skipped, truncated);
		return Optional.of(adaptation);
	}

	public void applyTo(RecognitionConfig.Builder configBuilder) {
		buildAdaptation().ifPresent(configBuilder::setAdaptation);
	}

	private float resolveBoost(Float boost) {
		float effective = boost != null ? boost : phraseBoostProperties.getDefaultBoost();
		if (effective <= MIN_BOOST) {
			effective = phraseBoostProperties.getDefaultBoost();
		}
		if (effective > MAX_BOOST) {
			effective = MAX_BOOST;
		}
		return effective;
	}
}
