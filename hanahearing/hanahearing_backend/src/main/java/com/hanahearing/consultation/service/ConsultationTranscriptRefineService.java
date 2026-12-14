package com.hanahearing.consultation.service;

import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmProvider;
import com.hanahearing.ai.core.LlmRawResponse;
import com.hanahearing.ai.core.LlmRequestSpec;
import com.hanahearing.ai.core.LlmRetryPolicy;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.stt.SttTranscriptRefineGlossaryLoader;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StreamUtils;
import org.springframework.util.StringUtils;

/** telephony·callManager 전사를 Claude Haiku + STT 보정 사전으로 교정. */
@Service
@RequiredArgsConstructor
@Slf4j
public class ConsultationTranscriptRefineService {

	private static final String DEFAULT_CLAUDE_MODEL = "claude-haiku-4-5";
	private static final String CLAUDE_BASE_URL = "https://api.anthropic.com";
	private static final String CLAUDE_MESSAGES_PATH = "/v1/messages";
	private static final int MAX_OUTPUT_TOKENS = 8192;
	/** 긴 전사 분할 보정 — 출력 max_tokens 한도·프롬프트(사전) 여유를 고려 */
	private static final int REFINE_CHUNK_CHARS = 10_000;
	/** 정상 교정 대비 과도한 축약으로 보이는 비율 (이하면 실패 처리) */
	private static final double MIN_OUTPUT_LENGTH_RATIO = 0.5d;
	private static final int LLM_MAX_RETRIES = 3;
	private static final long LLM_RETRY_BASE_DELAY_MS = 700L;

	private static final String SYSTEM_PROMPT = """
			당신은 보청기 상담 STT 전사 교정기입니다.
			사용자 메시지에 포함된 「보청기 상담 STT 보정 사전 (풍부판)」 전문을 정본으로 따르세요.
			사전의 베이스·형식·주의·섹션 [1]~[13] 규칙대로 전사 초안만 교정하세요.
			원문에 없는 내용을 추가·삭제·의역하지 마세요. STT 오인식·표기 흔들림만 고칩니다.
			전체 분량을 유지하세요. 요약·축약·발화 생략 금지.
			교정된 전사문만 plain text로 출력하세요.
			""";

	private final LlmGatewayRouter llmGatewayRouter;
	private final SttTranscriptRefineGlossaryLoader glossaryLoader;

	@Value("${consultation.stt.refine.enabled:true}")
	private boolean refineEnabled;

	@Value("${consultation.stt.refine.claude-api-key:}")
	private String refineClaudeApiKey;

	@Value("${consultation.cap.claude-api-key:}")
	private String capClaudeApiKey;

	@Value("${consultation.stt.refine.claude-model:" + DEFAULT_CLAUDE_MODEL + "}")
	private String refineClaudeModel;

	@Value("${consultation.stt.refine.claude-read-timeout-ms:120000}")
	private long refineClaudeReadTimeoutMs;

	@Value("${consultation.stt.refine.max-transcript-chars:48000}")
	private int maxTranscriptChars;

	private String callAiInstructionBody = "";

	@PostConstruct
	public void loadCallAiPrompt() throws IOException {
		ClassPathResource resource = new ClassPathResource("prompt/call-ai-transcript-refine.txt");
		callAiInstructionBody = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
	}

	/** 상담 탭 실시간 STT 초안 교정 — 실패 시 예외. */
	public String refineTranscript(String transcript) {
		if (!refineEnabled) {
			log.info("[consultation-stt-refine] disabled — returning input as-is");
			return normalizeInput(transcript);
		}

		String trimmed = normalizeInput(transcript);
		if (trimmed.length() > maxTranscriptChars) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 전사 문장이 너무 깁니다. " + maxTranscriptChars + "자 이하로 줄여 주세요.");
		}

		return refineInChunks(
				trimmed,
				SYSTEM_PROMPT,
				"[전사 초안]",
				resolveConsultationModel(),
				refineClaudeReadTimeoutMs,
				"consultation-stt-refine",
				true);
	}

	/** callManager 통화 전사 TXT 교정 — call-ai 업로드 경로에서 호출. */
	public String refineCallAiTranscript(String transcript) {
		String trimmed = normalizeInput(transcript);
		return refineInChunks(
				trimmed,
				callAiInstructionBody.trim(),
				"[통화 전사 TXT]",
				resolveConsultationModel(),
				refineClaudeReadTimeoutMs,
				"call-ai",
				true);
	}

	/** 긴 전사는 청크 보정 후 이어붙여 전체 분량을 유지한다. */
	private String refineInChunks(
			String trimmed,
			String systemPrompt,
			String transcriptSectionLabel,
			String model,
			long timeoutMs,
			String logTag,
			boolean throwOnLlmFailure) {
		List<String> chunks = splitIntoChunks(trimmed, REFINE_CHUNK_CHARS);
		if (chunks.size() == 1) {
			return invokeRefine(
					chunks.get(0),
					systemPrompt,
					transcriptSectionLabel,
					model,
					timeoutMs,
					logTag,
					throwOnLlmFailure);
		}

		log.info("[{}] 청크 보정 시작 chunks={} totalChars={}", logTag, chunks.size(), trimmed.length());
		StringBuilder merged = new StringBuilder();
		for (int i = 0; i < chunks.size(); i++) {
			String chunk = chunks.get(i);
			log.info("[{}] 청크 보정 {}/{} inputChars={}", logTag, i + 1, chunks.size(), chunk.length());
			String refinedChunk = invokeRefine(
					chunk,
					systemPrompt,
					transcriptSectionLabel + " (부분 " + (i + 1) + "/" + chunks.size() + ")",
					model,
					timeoutMs,
					logTag,
					throwOnLlmFailure);
			if (merged.length() > 0) {
				merged.append('\n');
			}
			merged.append(refinedChunk);
		}
		String result = merged.toString().trim();
		assertNotSeverelyShortened(trimmed, result, logTag, throwOnLlmFailure);
		log.info("[{}] 청크 보정 완료 chunks={} outputChars={}", logTag, chunks.size(), result.length());
		return result;
	}

	private String invokeRefine(
			String trimmed,
			String systemPrompt,
			String transcriptSectionLabel,
			String model,
			long timeoutMs,
			String logTag,
			boolean throwOnLlmFailure) {
		String apiKey = resolveClaudeApiKey();
		String glossary = glossaryLoader.loadGlossary();
		if (!StringUtils.hasText(glossary)) {
			log.warn("[{}] glossary empty — refining without dictionary", logTag);
		}
		String userPrompt = buildUserPrompt(trimmed, glossary, transcriptSectionLabel);

		int glossaryEntryCount = countGlossaryEntries(glossary);
		log.info("[{}] Haiku 보정 시작 model={} inputChars={} glossaryEntries={}",
				logTag, model, trimmed.length(), glossaryEntryCount);

		Map<String, Object> body = Map.of(
				"model", model,
				"max_tokens", MAX_OUTPUT_TOKENS,
				"temperature", 0.0,
				"system", systemPrompt,
				"messages", List.of(Map.of("role", "user", "content", userPrompt))
		);

		LlmRawResponse response;
		try {
			response = llmGatewayRouter.chatJson(LlmRequestSpec.builder()
					.provider(LlmProvider.CLAUDE)
					.baseUrl(CLAUDE_BASE_URL)
					.path(CLAUDE_MESSAGES_PATH)
					.apiKey(apiKey)
					.model(model)
					.timeoutMs(timeoutMs)
					.retryPolicy(LlmRetryPolicy.builder()
							.maxAttempts(LLM_MAX_RETRIES)
							.initialBackoffMs(LLM_RETRY_BASE_DELAY_MS)
							.maxBackoffMs(5000L)
							.build())
					.requestBody(body)
					.build());
		} catch (Exception e) {
			log.error("[{}] Haiku 호출 실패", logTag, e);
			if (throwOnLlmFailure) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" 전사 보정에 실패했습니다. 잠시 후 다시 시도해 주세요.");
			}
			return trimmed;
		}

		if (isOutputTruncated(response.getFinishReason())) {
			log.error("[{}] 출력 토큰 한도로 절단됨 finishReason={} inputChars={} outputChars={}",
					logTag,
					response.getFinishReason(),
					trimmed.length(),
					response.getContent() != null ? response.getContent().length() : 0);
			if (throwOnLlmFailure) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						" 전사가 길어 보정이 중간에 끊겼습니다. 다시 시도해 주세요.");
			}
			return trimmed;
		}

		String result = stripModelWrapping(response.getContent());
		if (!StringUtils.hasText(result)) {
			log.warn("[{}] empty response — fallback to input", logTag);
			return trimmed;
		}

		assertNotSeverelyShortened(trimmed, result, logTag, throwOnLlmFailure);

		log.info("[{}] Haiku 보정 완료 finishReason={} inputChars={} outputChars={}",
				logTag, response.getFinishReason(), trimmed.length(), result.length());
		return result.trim();
	}

	private String resolveConsultationModel() {
		return StringUtils.hasText(refineClaudeModel) ? refineClaudeModel.trim() : DEFAULT_CLAUDE_MODEL;
	}

	private String resolveClaudeApiKey() {
		if (StringUtils.hasText(refineClaudeApiKey)) {
			return refineClaudeApiKey.trim();
		}
		if (StringUtils.hasText(capClaudeApiKey)) {
			return capClaudeApiKey.trim();
		}
		throw new CommonException(ExceptionCode.INVALID_REQUEST,
				" 전사 보정을 쓰려면 Claude API 키(consultation.stt.refine.claude-api-key 또는 consultation.cap.claude-api-key)를 설정해 주세요.");
	}

	private static String normalizeInput(String transcript) {
		if (transcript == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, " 전사 문장이 비어 있습니다.");
		}
		String trimmed = transcript.trim();
		if (trimmed.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, " 전사 문장이 비어 있습니다.");
		}
		return trimmed;
	}

	private static String buildUserPrompt(String transcript, String glossary, String sectionLabel) {
		StringBuilder sb = new StringBuilder();
		if (StringUtils.hasText(glossary)) {
			sb.append(glossary.trim()).append("\n\n");
		}
		sb.append(sectionLabel).append('\n').append(transcript);
		return sb.toString();
	}

	static int countGlossaryEntries(String glossary) {
		if (!StringUtils.hasText(glossary)) {
			return 0;
		}
		return (int) glossary.lines()
				.filter(line -> {
					String t = line.trim();
					return !t.isEmpty()
							&& !t.startsWith("#")
							&& !t.startsWith("=")
							&& !t.matches("\\[\\d+].*");
				})
				.count();
	}

	/** 줄바꿈 경계를 우선해 청크 분할 (가능하면 중간 문장 절단 최소화). */
	static List<String> splitIntoChunks(String text, int maxChars) {
		List<String> chunks = new ArrayList<>();
		if (text == null || text.isEmpty()) {
			return chunks;
		}
		if (maxChars <= 0 || text.length() <= maxChars) {
			chunks.add(text);
			return chunks;
		}

		int start = 0;
		while (start < text.length()) {
			int end = Math.min(start + maxChars, text.length());
			if (end < text.length()) {
				int breakAt = text.lastIndexOf('\n', end);
				if (breakAt > start) {
					end = breakAt + 1;
				}
			}
			String chunk = text.substring(start, end).trim();
			if (!chunk.isEmpty()) {
				chunks.add(chunk);
			}
			start = end;
			while (start < text.length() && Character.isWhitespace(text.charAt(start))) {
				start++;
			}
		}
		if (chunks.isEmpty()) {
			chunks.add(text);
		}
		return chunks;
	}

	static boolean isOutputTruncated(String finishReason) {
		if (!StringUtils.hasText(finishReason)) {
			return false;
		}
		String normalized = finishReason.trim().toLowerCase(Locale.ROOT).replace('-', '_');
		return "max_tokens".equals(normalized) || "length".equals(normalized);
	}

	private static void assertNotSeverelyShortened(
			String input, String output, String logTag, boolean throwOnFailure) {
		if (!StringUtils.hasText(input) || !StringUtils.hasText(output)) {
			return;
		}
		if (output.length() >= (int) Math.ceil(input.length() * MIN_OUTPUT_LENGTH_RATIO)) {
			return;
		}
		log.error("[{}] 보정 결과가 원문 대비 과도하게 짧음 inputChars={} outputChars={}",
				logTag, input.length(), output.length());
		if (throwOnFailure) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 보정 결과가 원문보다 크게 줄었습니다. 원문을 유지한 채 다시 시도해 주세요.");
		}
	}

	private static String stripModelWrapping(String text) {
		if (text == null) {
			return "";
		}
		String trimmed = text.trim();
		if (trimmed.startsWith("```")) {
			int firstNewline = trimmed.indexOf('\n');
			int lastFence = trimmed.lastIndexOf("```");
			if (firstNewline > 0 && lastFence > firstNewline) {
				return trimmed.substring(firstNewline + 1, lastFence).trim();
			}
		}
		return trimmed;
	}
}
