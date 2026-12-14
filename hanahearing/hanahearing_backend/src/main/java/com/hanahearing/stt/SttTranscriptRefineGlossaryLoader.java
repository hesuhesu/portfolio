package com.hanahearing.stt;

import com.hanahearing.stt.config.GoogleCloudSttPhraseBoostProperties;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;
import org.springframework.util.StreamUtils;
import org.springframework.util.StringUtils;

/** Haiku 전사 보정용 STT 보정 사전 — stt-phrase-boost.txt 전문 로드. */
@Component
@RequiredArgsConstructor
@Slf4j
public class SttTranscriptRefineGlossaryLoader {

	private static final String DEFAULT_GLOSSARY_FILE = "classpath:stt/stt-phrase-boost.txt";

	private final ResourceLoader resourceLoader;
	private final GoogleCloudSttPhraseBoostProperties phraseBoostProperties;

	/** 비우면 google.cloud.stt-phrase-boost.phrases-file 사용 */
	@Value("${consultation.stt.refine.glossary-file:}")
	private String glossaryFileOverride;

	private volatile String cachedGlossary;

	public String loadGlossary() {
		if (cachedGlossary != null) {
			return cachedGlossary;
		}
		synchronized (this) {
			if (cachedGlossary != null) {
				return cachedGlossary;
			}
			cachedGlossary = readGlossaryFile();
			return cachedGlossary;
		}
	}

	private String resolveGlossaryFile() {
		if (StringUtils.hasText(glossaryFileOverride)) {
			return glossaryFileOverride.trim();
		}
		String phrasesFile = phraseBoostProperties.getPhrasesFile();
		if (StringUtils.hasText(phrasesFile)) {
			return phrasesFile.trim();
		}
		return DEFAULT_GLOSSARY_FILE;
	}

	private String readGlossaryFile() {
		String glossaryFile = resolveGlossaryFile();
		Resource resource = resourceLoader.getResource(glossaryFile);
		try {
			String content = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
			if (!StringUtils.hasText(content)) {
				log.warn("[stt-transcript-refine] glossary file is empty: {}", glossaryFile);
				return "";
			}
			int lineCount = (int) content.lines()
					.filter(line -> !line.trim().isEmpty())
					.count();
			log.info("[stt-transcript-refine] loaded glossary from {} ({} lines)", glossaryFile, lineCount);
			return content.trim();
		} catch (IOException e) {
			log.error("[stt-transcript-refine] failed to read glossary file: {}", glossaryFile, e);
			return "";
		}
	}
}
