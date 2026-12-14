package com.hanahearing.stt;

import com.hanahearing.stt.config.GoogleCloudSttPhraseBoostProperties;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/** stt-phrase-boost.txt 등 phrase 목록 로드. */
@Component
@RequiredArgsConstructor
@Slf4j
public class SttPhraseBoostPhraseLoader {

	private final GoogleCloudSttPhraseBoostProperties phraseBoostProperties;
	private final ResourceLoader resourceLoader;

	public List<GoogleCloudSttPhraseBoostProperties.PhraseEntry> loadPhrases() {
		String location = phraseBoostProperties.getPhrasesFile();
		if (!StringUtils.hasText(location)) {
			return Collections.emptyList();
		}

		Resource resource = resourceLoader.getResource(location.trim());
		if (!resource.exists()) {
			log.warn("[stt-phrase-boost] phrases file not found: {}", location);
			return Collections.emptyList();
		}

		List<GoogleCloudSttPhraseBoostProperties.PhraseEntry> entries = new ArrayList<>();
		int lineNo = 0;
		try (BufferedReader reader = new BufferedReader(
				new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8))) {
			String line;
			while ((line = reader.readLine()) != null) {
				lineNo++;
				parseLine(line, lineNo).ifPresent(entries::add);
			}
		} catch (IOException e) {
			log.error("[stt-phrase-boost] failed to read phrases file: {}", location, e);
			return Collections.emptyList();
		}

		log.info("[stt-phrase-boost] loaded {} phrases from {}", entries.size(), location);
		return entries;
	}

	static Optional<GoogleCloudSttPhraseBoostProperties.PhraseEntry> parseLine(String line, int lineNo) {
		if (line == null) {
			return Optional.empty();
		}
		String trimmed = line.trim();
		if (trimmed.isEmpty() || trimmed.startsWith("#")) {
			return Optional.empty();
		}
		// Haiku 보정 사전(풍부판) 형식 — Google phrase boost 에는 단일 표기 줄만 사용
		if (trimmed.startsWith("=")) {
			return Optional.empty();
		}
		if (trimmed.matches("\\[\\d+].*")) {
			return Optional.empty();
		}
		if (trimmed.startsWith("- ")) {
			return Optional.empty();
		}
		if (trimmed.contains(" -> ")) {
			return Optional.empty();
		}
		if (trimmed.contains("보청기 상담 STT 보정 사전")
				|| "베이스".equals(trimmed)
				|| "형식".equals(trimmed)
				|| "주의".equals(trimmed)) {
			return Optional.empty();
		}

		String value = trimmed;
		Float boost = null;
		int separator = trimmed.lastIndexOf('|');
		if (separator > 0 && separator < trimmed.length() - 1) {
			String boostPart = trimmed.substring(separator + 1).trim();
			try {
				boost = Float.parseFloat(boostPart);
				value = trimmed.substring(0, separator).trim();
			} catch (NumberFormatException ignored) {
				value = trimmed;
			}
		}

		if (!StringUtils.hasText(value)) {
			log.warn("[stt-phrase-boost] skip invalid line {}: {}", lineNo, line);
			return Optional.empty();
		}

		GoogleCloudSttPhraseBoostProperties.PhraseEntry entry = new GoogleCloudSttPhraseBoostProperties.PhraseEntry();
		entry.setValue(value);
		entry.setBoost(boost);
		return Optional.of(entry);
	}
}
