package com.hanahearing.stt;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.stt.config.GoogleCloudSttPhraseBoostProperties;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.DefaultResourceLoader;

class SttSpeechAdaptationBuilderTest {

	@Test
	void should_BuildAdaptation_When_PhrasesFileExists() {
		GoogleCloudSttPhraseBoostProperties properties = new GoogleCloudSttPhraseBoostProperties();
		properties.setEnabled(true);
		properties.setPhrasesFile("classpath:stt/stt-phrase-boost.txt");

		SttSpeechAdaptationBuilder builder = new SttSpeechAdaptationBuilder(
				properties,
				new SttPhraseBoostPhraseLoader(properties, new DefaultResourceLoader())
		);

		assertThat(builder.buildAdaptation()).isPresent();
		assertThat(builder.buildAdaptation().orElseThrow().getPhraseSetsCount()).isEqualTo(1);
	}

	@Test
	void should_ReturnEmpty_When_Disabled() {
		GoogleCloudSttPhraseBoostProperties properties = new GoogleCloudSttPhraseBoostProperties();
		properties.setEnabled(false);

		SttSpeechAdaptationBuilder builder = new SttSpeechAdaptationBuilder(
				properties,
				new SttPhraseBoostPhraseLoader(properties, new DefaultResourceLoader())
		);

		assertThat(builder.buildAdaptation()).isEmpty();
	}
}
