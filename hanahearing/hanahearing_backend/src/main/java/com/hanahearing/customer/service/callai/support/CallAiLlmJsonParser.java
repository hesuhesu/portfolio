package com.hanahearing.customer.service.callai.support;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;

/**
 * LLM이 반환한 텍스트에서 JSON만 안정적으로 꺼내 파싱한다 (코드펜스·앞뒤 잡담 방어).
 */
public final class CallAiLlmJsonParser {

	private CallAiLlmJsonParser() {
	}

	public static JsonNode parseTree(ObjectMapper objectMapper, String rawText) throws IOException {
		String text = sanitizeModelJsonText(rawText);
		if (text.isBlank()) {
			throw new IOException("LLM 응답이 비어 있습니다.");
		}
		try {
			JsonNode node = objectMapper.readTree(text);
			if (node.isTextual()) {
				String nested = sanitizeModelJsonText(node.asText(""));
				if (!nested.isBlank()) {
					return objectMapper.readTree(nested);
				}
			}
			return node;
		} catch (IOException first) {
			String candidate = extractLikelyJsonObject(text);
			if (candidate != null) {
				JsonNode node = objectMapper.readTree(candidate);
				if (node.isTextual()) {
					String nested = sanitizeModelJsonText(node.asText(""));
					if (!nested.isBlank()) {
						return objectMapper.readTree(nested);
					}
				}
				return node;
			}
			throw first;
		}
	}

	public static String sanitizeModelJsonText(String rawText) {
		String text = rawText == null ? "" : rawText.trim();
		if (text.isBlank()) {
			return "";
		}
		if (text.startsWith("```")) {
			text = text.replaceFirst("^```(?:json)?\\s*", "");
			text = text.replaceFirst("\\s*```$", "");
		}
		return text.trim();
	}

	public static String extractLikelyJsonObject(String text) {
		if (text == null || text.isBlank()) {
			return null;
		}
		int start = text.indexOf('{');
		int end = text.lastIndexOf('}');
		if (start < 0 || end <= start) {
			return null;
		}
		return text.substring(start, end + 1).trim();
	}
}
