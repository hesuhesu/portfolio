package com.hanahearing.consultation.service;

import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmProvider;
import com.hanahearing.ai.core.LlmRequestSpec;
import com.hanahearing.ai.core.LlmRetryPolicy;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.consultation.dto.CapClassifyResult;
import com.hanahearing.domain.FranchiseSttKey;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.StreamUtils;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import org.springframework.web.util.HtmlUtils;

/**
 * 상담 전사문을 Complain / Action / Record / Plan(CARP)로 분류한다. Gemini JSON 응답 사용.
 *
 * <p>API 키 소스: {@link #USE_FRANCHISE_STT_KEY_FROM_DB} 로 yml(전역) ↔ franchise_stt_key(DB) 전환.
 * Call AI / KT callManager 경로는 이 서비스를 쓰지 않으므로 영향 없음.
 */
@Service
@Slf4j
public class ConsultationCapClassificationService {

	/**
	 * CARP API 키 소스 전환 플래그.
	 * <ul>
	 *   <li>{@code false}: application.yml {@code consultation.cap.*-api-key}</li>
	 *   <li>{@code true}: 가맹점 {@code franchise_stt_key} DB만 (provider별 미등록 시 yml 폴백 없음)</li>
	 * </ul>
	 */
	private static final boolean USE_FRANCHISE_STT_KEY_FROM_DB = true;

	private static final int MAX_TRANSCRIPT_CHARS = 48_000;
	private static final String DEFAULT_PROVIDER = "gemini";
	private static final String DEFAULT_MODEL = "gemini-3.5-flash";
	private static final String DEFAULT_OPENAI_MODEL = "gpt-4.1";
	private static final String DEFAULT_CLAUDE_MODEL = "claude-sonnet-4-6";
	private static final int MAX_COMPLETION_TOKENS = 9000;
	private static final String CLAUDE_BASE_URL = "https://api.anthropic.com";
	private static final String CLAUDE_MESSAGES_PATH = "/v1/messages";
	private static final long DEFAULT_CLAUDE_READ_TIMEOUT_MS = 300_000L;
	private static final int LLM_MAX_RETRIES = 3;
	private static final long LLM_RETRY_BASE_DELAY_MS = 700L;
	private static final Pattern MD_BOLD = Pattern.compile("\\*\\*([^*]+)\\*\\*");
	private static final Pattern MD_UNDERLINE = Pattern.compile("__([^_]+)__");

	private static final String SYSTEM_PROMPT = """
			출력은 JSON 형식만 허용됩니다.
			설명 문장, 마크다운 코드블록, 태그형 출력은 금지합니다.
			""";

	private record SpeakerListenerText(String speakerText, String listenerText) {
	}

	private final ObjectMapper objectMapper;
	private final LlmGatewayRouter llmGatewayRouter;
	private final FranchiseMapper franchiseMapper;
	private final String carpPromptTemplate;

	@Value("${consultation.cap.llm-provider:" + DEFAULT_PROVIDER + "}")
	private String llmProvider;

	@Value("${consultation.cap.gemini-api-key:}")
	private String geminiApiKey;

	@Value("${consultation.cap.gemini-model:" + DEFAULT_MODEL + "}")
	private String geminiModel;

	@Value("${consultation.cap.openai-api-key:}")
	private String openAiApiKey;

	@Value("${consultation.cap.openai-model:" + DEFAULT_OPENAI_MODEL + "}")
	private String openAiModel;

	@Value("${consultation.cap.claude-api-key:}")
	private String claudeApiKey;

	@Value("${consultation.cap.claude-model:" + DEFAULT_CLAUDE_MODEL + "}")
	private String claudeModel;

	@Value("${consultation.cap.claude-read-timeout-ms:" + DEFAULT_CLAUDE_READ_TIMEOUT_MS + "}")
	private long claudeReadTimeoutMs;

	public ConsultationCapClassificationService(
			ObjectMapper objectMapper,
			LlmGatewayRouter llmGatewayRouter,
			FranchiseMapper franchiseMapper) {
		this.objectMapper = objectMapper;
		this.llmGatewayRouter = llmGatewayRouter;
		this.franchiseMapper = franchiseMapper;
		this.carpPromptTemplate = loadPromptTemplate();
	}

	/** 하위 호환 — franchiseId 없이 yml 키만 사용 */
	public CapClassifyResult classify(String transcript, String providerOverride) {
		return classify(transcript, providerOverride, null);
	}

	public CapClassifyResult classify(String transcript, String providerOverride, Long franchiseId) {
		if (transcript == null || transcript.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, " 전사 문장이 비어 있습니다.");
		}
		String trimmed = transcript.trim();
		if (trimmed.length() > MAX_TRANSCRIPT_CHARS) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					" 전사 문장이 너무 깁니다. " + MAX_TRANSCRIPT_CHARS + "자 이하로 줄여 주세요.");
		}
		LlmProvider resolvedProvider = resolveCapLlmProvider(providerOverride);
		log.info("[consultation-cap] CARP 분류 시작 provider={} model={} transcriptChars={} keySource={} franchiseId={}",
				resolveEffectiveProvider(providerOverride),
				resolveEffectiveModel(providerOverride),
				trimmed.length(),
				USE_FRANCHISE_STT_KEY_FROM_DB ? "franchise_stt_key(DB)" : "yml",
				franchiseId);
		// DB 키 모드인데 franchiseId 미전달 → 프론트 헤더 복원 race 등. 키 없음과 구분한다.
		if (USE_FRANCHISE_STT_KEY_FROM_DB && franchiseId == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					"가맹점 정보가 없습니다. 상단에서 가맹점을 선택한 뒤 다시 시도해 주세요.");
		}
		String resolvedApiKey = resolveCapApiKey(resolvedProvider, franchiseId);
		if (resolvedProvider == LlmProvider.OPENAI) {
			if (resolvedApiKey == null || resolvedApiKey.isBlank()) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						"GPT 키가 등록되어 있지 않습니다. 가맹점 STT/LLM 키를 확인해 주세요.");
			}
		} else if (resolvedProvider == LlmProvider.CLAUDE) {
			if (resolvedApiKey == null || resolvedApiKey.isBlank()) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST,
						"Claude 키가 등록되어 있지 않습니다. 가맹점 STT/LLM 키를 확인해 주세요.");
			}
		} else if (resolvedApiKey == null || resolvedApiKey.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					"Gemini 키가 등록되어 있지 않습니다. 가맹점 STT/LLM 키를 확인해 주세요.");
		}

		SpeakerListenerText separated = splitSpeakerListener(trimmed, providerOverride, franchiseId);
		String classificationInput = buildSeparatedTranscriptForCarp(separated, trimmed);

		try {
			int inputLength = classificationInput.replaceAll("\\s+", "").length();
			int minTargetLength = Math.max(300, (int) Math.floor(inputLength * 0.18));
			CapClassifyResult first = requestGeminiClassify(classificationInput, minTargetLength, false, providerOverride, franchiseId);
			boolean firstTooShort = isTooShort(first, inputLength, minTargetLength);
			boolean firstImbalanced = isImbalanced(first);
			boolean firstPlanDominant = isPlanDominant(first, inputLength);
			boolean firstConversational = isConversationalLeak(first);
			int firstOutputLength = outputLength(first);
			if (firstTooShort || firstImbalanced || firstPlanDominant || firstConversational) {
				log.info(
						"[consultation-cap] first output invalid. tooShort={}, imbalanced={}, planDominant={}, conversational={}, input={}, minTarget={}, retryWithStrictPrompt=true",
						firstTooShort, firstImbalanced, firstPlanDominant, firstConversational, inputLength, minTargetLength);
				CapClassifyResult retried = requestGeminiClassify(classificationInput, minTargetLength, true, providerOverride, franchiseId);
				boolean retryTooShort = isTooShort(retried, inputLength, minTargetLength);
				boolean retryImbalanced = isImbalanced(retried);
				boolean retryPlanDominant = isPlanDominant(retried, inputLength);
				boolean retryConversational = isConversationalLeak(retried);
				int retryOutputLength = outputLength(retried);
				if (!retryTooShort && !retryImbalanced && !retryPlanDominant && !retryConversational) {
					log.info("[consultation-cap] classify path=retry_accepted inputLen={} outputLen={}", inputLength, retryOutputLength);
					return withSeparatedTranscript(retried, separated);
				}
				// 재시도 결과가 유의미하게 채워졌다면, 폴백보다 GPT 결과를 우선 채택한다.
				if (hasMeaningfulContent(retried) && !retryConversational) {
					log.info(
							"[consultation-cap] classify path=retry_relaxed_accept inputLen={} firstOutLen={} retryOutLen={} retryTooShort={} retryImbalanced={} retryPlanDominant={} retryConversational={}",
							inputLength, firstOutputLength, retryOutputLength, retryTooShort, retryImbalanced, retryPlanDominant, retryConversational);
					return withSeparatedTranscript(retried, separated);
				}
				log.warn("[consultation-cap] retry output still invalid. tooShort={}, imbalanced={}, planDominant={}, conversational={}. fallback to keyword detailed.",
						retryTooShort, retryImbalanced, retryPlanDominant, retryConversational);
				log.info("[consultation-cap] classify path=fallback inputLen={} firstOutLen={} retryOutLen={}", inputLength, firstOutputLength,
						retryOutputLength);
				return classifyByKeywordFallbackDetailed(classificationInput, separated);
			}
			log.info("[consultation-cap] classify path=first_accepted inputLen={} outputLen={}", inputLength, firstOutputLength);
			return withSeparatedTranscript(first, separated);
		} catch (CommonException e) {
			String message = e.getMessage() == null ? "" : e.getMessage();
			if (message.contains("호출 횟수가 너무 많습니다") || message.contains("요청이 많습니다")) {
				log.warn("[consultation-cap] gemini overloaded. fallback to keyword detailed. message={}", message);
				return classifyByKeywordFallbackDetailed(classificationInput, separated);
			}
			throw e;
		} catch (WebClientResponseException e) {
			// 잘못된 API 키·권한 오류는 폴백 없이 프론트에 실패로 전달
			throwIfLlmCredentialError(e);
			log.warn("[consultation-cap] gemini http {} body={}", e.getStatusCode(), e.getResponseBodyAsString());
			return classifyByKeywordFallbackDetailed(classificationInput, separated);
		} catch (IOException e) {
			log.warn("[consultation-cap] llm json parse failed. fallback to keyword detailed. message={}", e.getMessage());
			return classifyByKeywordFallbackDetailed(classificationInput, separated);
		} catch (Exception e) {
			WebClientResponseException httpErr = findWebClientResponseException(e);
			if (httpErr != null) {
				throwIfLlmCredentialError(httpErr);
			}
			log.error("[consultation-cap] gemini unexpected", e);
			return classifyByKeywordFallbackDetailed(classificationInput, separated);
		}
	}

	/** LLM API 키·인증 실패면 CommonException으로 변환해 폴백하지 않는다. */
	private static void throwIfLlmCredentialError(WebClientResponseException e) {
		if (!isLlmCredentialError(e)) {
			return;
		}
		log.warn("[consultation-cap] llm credential error status={} body={}",
				e.getStatusCode(), e.getResponseBodyAsString());
		throw new CommonException(ExceptionCode.INVALID_REQUEST,
				" LLM API 키가 유효하지 않거나 권한이 없습니다. 가맹점 STT/LLM 키를 확인해 주세요.");
	}

	private static boolean isLlmCredentialError(WebClientResponseException e) {
		int code = e.getStatusCode().value();
		if (code == 401 || code == 403) {
			return true;
		}
		String body = e.getResponseBodyAsString();
		if (body == null || body.isBlank()) {
			return false;
		}
		String lower = body.toLowerCase();
		return lower.contains("invalid_api_key")
				|| lower.contains("incorrect api key")
				|| lower.contains("api key not valid")
				|| lower.contains("api_key_invalid")
				|| lower.contains("permission_denied")
				|| lower.contains("authentication")
				|| lower.contains("unauthorized")
				|| lower.contains("invalid x-api-key")
				|| lower.contains("invalid authentication");
	}

	private static WebClientResponseException findWebClientResponseException(Throwable e) {
		Throwable cur = e;
		while (cur != null) {
			if (cur instanceof WebClientResponseException wcre) {
				return wcre;
			}
			cur = cur.getCause();
		}
		return null;
	}

	private CapClassifyResult classifyByKeywordFallbackDetailed(String transcript) {
		return classifyByKeywordFallbackDetailed(transcript, splitSpeakerListenerFallback(transcript));
	}

	private CapClassifyResult classifyByKeywordFallbackDetailed(String transcript, SpeakerListenerText separated) {
		StringBuilder complain = new StringBuilder();
		StringBuilder action = new StringBuilder();
		StringBuilder record = new StringBuilder();
		StringBuilder plan = new StringBuilder();

		for (String sentence : splitTranscriptForFallback(transcript)) {
			String line = sentence == null ? "" : sentence.trim();
			if (line.length() < 2) {
				continue;
			}
			String compact = compactFallbackLine(line);
			if (compact.isBlank()) {
				continue;
			}
			String bucket = resolveFallbackBucket(line);
			if ("complain".equals(bucket)) {
				appendLine(complain, compact);
			} else if ("action".equals(bucket)) {
				appendLine(action, compact);
			} else if ("plan".equals(bucket)) {
				appendLine(plan, compact);
			} else {
				appendLine(record, compact);
			}
		}

		return new CapClassifyResult(
				plainTextToEditorHtml(normalizeComplainPlain(complain.toString())),
				plainTextToEditorHtml(normalizeActionPlain(action.toString())),
				plainTextToEditorHtml(normalizeRecordPlain(record.toString())),
				plainTextToEditorHtml(normalizePlanPlain(plan.toString())),
				separated.speakerText(),
				separated.listenerText());
	}

	private static String compactFallbackLine(String line) {
		if (line == null) {
			return "";
		}
		String s = line.trim();
		if (s.isBlank()) {
			return "";
		}
		// 상담 대화체/군더더기 제거 (fallback가 원문 복사처럼 보이는 현상 완화)
		s = s.replaceAll("^(네|예|어|음|아|자|그러면|그럼|근데|그래서)\\s*[,.]?\\s*", "");
		s = s.replaceAll("(해드릴게요|해드릴게|드려볼게요|드려볼게|볼게요|볼게)\\s*$", "안내");
		s = s.replaceAll("\\s+", " ").trim();
		if (s.length() < 6) {
			return "";
		}
		return s;
	}

	private SpeakerListenerText splitSpeakerListener(String transcript, String providerOverride, Long franchiseId) {
		try {
			SpeakerListenerText separated = requestSpeakerListenerSplit(transcript, providerOverride, false, franchiseId);
			if (!isSpeakerListenerSplitWeak(separated, transcript)) {
				return separated;
			}
			log.info("[consultation-cap] speaker/listener split weak. retryWithStrictPrompt=true");
			SpeakerListenerText retried = requestSpeakerListenerSplit(transcript, providerOverride, true, franchiseId);
			if (!isSpeakerListenerSplitWeak(retried, transcript)) {
				return retried;
			}
			log.warn("[consultation-cap] speaker/listener split still weak. fallback to keyword split.");
		} catch (Exception e) {
			log.warn("[consultation-cap] speaker/listener split failed. fallback to keyword split. message={}", e.getMessage());
		}
		return splitSpeakerListenerFallback(transcript);
	}

	private SpeakerListenerText requestSpeakerListenerSplit(String transcript, String providerOverride, boolean strict, Long franchiseId) throws Exception {
		String strictGuide = strict
				? """
				[엄격 재분리 규칙]
				- speakerText/listenerText 한쪽에 대부분 몰아넣지 말고, 실제 역할 단서로 다시 나눠라.
				- 상담원이 고객에게 묻는 질문은 speakerText, 고객이 요청·호소·문의하는 질문은 listenerText다.
				- speakerText에 고객의 증상·불편·개인 상황이 들어갔거나, listenerText에 상담원의 안내·조치가 들어갔다면 다시 옮겨라.
				- "네", "예", "음" 같은 단독 맞장구는 의미가 약하면 생략하고, 중요한 동의/거절일 때만 문맥에 맞는 쪽에 넣어라.
				"""
				: "";
		String userPrompt = """
				역할: 상담 STT 원문에서 상담원 발화와 고객·보호자 발화를 추론해 분리한다.

				[필드 의미 - 매우 중요]
				- speakerText 필드명은 "상담원/센터 직원 발화"라는 뜻으로만 사용한다.
				- listenerText 필드명은 "고객/보호자 발화"라는 뜻으로만 사용한다.
				- 일반적인 대화의 화자/청자 개념으로 해석하지 말고, 반드시 상담 업무 역할로 나눈다.

				[상담원 발화 단서 -> speakerText]
				- 고객을 부르거나 응대: "고객님", "선생님", "네 고객님"
				- 업무 안내/설명/확인: "안내드리겠습니다", "확인해드릴게요", "말씀드리면", "도와드릴게요"
				- 조치/검사/피팅/예약: "조정해드릴게요", "피팅하겠습니다", "검사해보겠습니다", "예약 도와드릴게요"
				- 상담원이 묻는 질문: "언제 가능하세요?", "방문 가능하실까요?", "어디가 불편하세요?"

				[고객·보호자 발화 단서 -> listenerText]
				- 본인/가족 상태: "제가", "저는", "저희", "우리 어머니", "아버지가", "보호자인데요"
				- 증상/불편/요청: "안 들려요", "불편해요", "아파요", "잡음이 나요", "조정해주세요"
				- 고객 문의/응답: "가능할까요?", "언제 가면 되나요?", "네 그때 갈게요", "오후가 좋아요"

				[분리 규칙]
				- 원문 발화를 최대한 그대로 보존하고, 요약·재작성·새 사실 추가를 하지 마라.
				- 문장 순서는 원문 순서를 유지한다.
				- 한 문장 안에 상담원 발화와 고객 발화가 섞였으면 의미 단위로 나누어 각각의 배열에 넣는다.
				- 누가 말했는지 정말 불명확한 짧은 맞장구는 분류 정확도를 위해 생략해도 된다.
				- 각 값은 문자열 배열로 작성하고, 한 항목은 한 발화 또는 한 의미 단위로 작성한다.

				%s

				[출력 형식]
				- JSON 형식만 출력하라.
				- 키는 speakerText, listenerText를 사용하라.

				[입력]
				%s
				""".formatted(strictGuide, transcript);

		String llmText = requestLlmClassifyText(userPrompt, strict, providerOverride, speakerListenerResponseSchema(), franchiseId);
		JsonNode root = parseCapJsonNode(llmText);
		return normalizeSpeakerListenerRoles(new SpeakerListenerText(
				normalizeSeparatedPlain(textOrEmpty(root, "speakerText", "speaker", "화자", "상담원")),
				normalizeSeparatedPlain(textOrEmpty(root, "listenerText", "listener", "청자", "고객", "보호자"))));
	}

	private static String buildSeparatedTranscriptForCarp(SpeakerListenerText separated, String fallbackTranscript) {
		String speakerText = separated == null ? "" : separated.speakerText();
		String listenerText = separated == null ? "" : separated.listenerText();
		if (isBlank(speakerText) && isBlank(listenerText)) {
			return fallbackTranscript == null ? "" : fallbackTranscript;
		}
		return """
				[화자(상담원) 발화]
				%s

				[청자(고객·보호자) 발화]
				%s
				""".formatted(
				isBlank(speakerText) ? "분리된 화자 발화 없음" : speakerText,
				isBlank(listenerText) ? "분리된 청자 발화 없음" : listenerText);
	}

	private static boolean isSpeakerListenerSplitWeak(SpeakerListenerText separated, String transcript) {
		if (separated == null) {
			return true;
		}
		String speakerText = separated.speakerText() == null ? "" : separated.speakerText().trim();
		String listenerText = separated.listenerText() == null ? "" : separated.listenerText().trim();
		if (speakerText.isBlank() || listenerText.isBlank()) {
			return true;
		}
		String speakerCompact = speakerText.replaceAll("\\s+", "");
		String listenerCompact = listenerText.replaceAll("\\s+", "");
		if (speakerCompact.equals(listenerCompact)) {
			return true;
		}
		int inputLength = transcript == null ? 0 : transcript.replaceAll("\\s+", "").length();
		if (inputLength < 250) {
			return false;
		}
		int outputLength = speakerCompact.length() + listenerCompact.length();
		if (outputLength < Math.max(80, (int) Math.floor(inputLength * 0.18))) {
			return true;
		}
		int maxSide = Math.max(speakerCompact.length(), listenerCompact.length());
		return outputLength > 0 && ((double) maxSide / (double) outputLength) > 0.96;
	}

	private static SpeakerListenerText normalizeSpeakerListenerRoles(SpeakerListenerText separated) {
		if (separated == null) {
			return new SpeakerListenerText("", "");
		}
		String speakerText = separated.speakerText() == null ? "" : separated.speakerText();
		String listenerText = separated.listenerText() == null ? "" : separated.listenerText();
		SpeakerListenerText rebalanced = rebalanceSeparatedLines(speakerText, listenerText);
		speakerText = rebalanced.speakerText();
		listenerText = rebalanced.listenerText();
		int speakerCounselorScore = counselorCueScore(speakerText);
		int speakerCustomerScore = customerCueScore(speakerText);
		int listenerCounselorScore = counselorCueScore(listenerText);
		int listenerCustomerScore = customerCueScore(listenerText);
		if (speakerText.isBlank() && listenerCounselorScore > listenerCustomerScore && listenerCounselorScore >= 2) {
			log.info("[consultation-cap] listener text looks like counselor monologue. moving to speakerText.");
			return new SpeakerListenerText(listenerText, "");
		}
		if (listenerText.isBlank() && speakerCustomerScore > speakerCounselorScore && speakerCustomerScore >= 2) {
			log.info("[consultation-cap] speaker text looks like customer monologue. moving to listenerText.");
			return new SpeakerListenerText("", speakerText);
		}
		boolean looksSwapped = speakerCustomerScore > speakerCounselorScore
				&& listenerCounselorScore > listenerCustomerScore
				&& (speakerCustomerScore + listenerCounselorScore) >= 3;
		if (looksSwapped) {
			log.info("[consultation-cap] speaker/listener roles look swapped. applying auto-correction.");
			return new SpeakerListenerText(listenerText, speakerText);
		}
		return new SpeakerListenerText(speakerText, listenerText);
	}

	private static SpeakerListenerText rebalanceSeparatedLines(String speakerText, String listenerText) {
		StringBuilder speaker = new StringBuilder();
		StringBuilder listener = new StringBuilder();
		for (String line : splitSeparatedLines(speakerText)) {
			String role = resolveSpeakerListenerRole(line);
			if ("listener".equals(role) && customerCueScore(line) > counselorCueScore(line)) {
				appendLine(listener, line);
			} else {
				appendLine(speaker, line);
			}
		}
		for (String line : splitSeparatedLines(listenerText)) {
			String role = resolveSpeakerListenerRole(line);
			if ("speaker".equals(role) && counselorCueScore(line) > customerCueScore(line)) {
				appendLine(speaker, line);
			} else {
				appendLine(listener, line);
			}
		}
		return new SpeakerListenerText(
				normalizeSeparatedPlain(speaker.toString()),
				normalizeSeparatedPlain(listener.toString()));
	}

	private static String[] splitSeparatedLines(String text) {
		if (text == null || text.isBlank()) {
			return new String[0];
		}
		return splitTranscriptForFallback(text);
	}

	private CapClassifyResult requestGeminiClassify(String transcript, int minTargetLength, boolean strict, String providerOverride, Long franchiseId) throws Exception {
		String strictGuide = strict
				? """
				[재시도 보정 규칙]
				- 항목 쏠림을 피하고 C/A/R/P를 균형 있게 채워라.
				- 불명확 문장은 억지 해석하지 말고 "확인 필요"로 작성하라.
				- 각 항목은 최대 5줄을 넘기지 말고 핵심만 유지하라.
				- "~합니다/하였습니다/안내함" 같은 서술체 문장은 쓰지 말고, 명사형·키워드만으로 적어라.
				"""
				: "";
		String userPrompt = """
				%s

				%s

				[출력 형식]
				- JSON 형식만 출력하라.
				- 키는 C, A, R, P를 사용하라.
				- 각 값은 문자열 배열로 작성하라.
				- 입력은 이미 화자(상담원)와 청자(고객·보호자)로 분리되어 있다.
				- C는 청자 발화 중심, A는 화자 발화 중심으로 작성하라.

				[입력]
				%s
				""".formatted(carpPromptTemplate, strictGuide, transcript);

		String llmText = requestLlmClassifyText(userPrompt, strict, providerOverride, carpResponseSchema(), franchiseId);
		if (llmText == null || llmText.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, "분류 응답이 비어 있습니다.");
		}
		JsonNode cap = parseCapJsonNode(llmText);
		if (cap.hasNonNull("error")) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					cap.path("error").path("message").asText("분류 실패"));
		}
		return new CapClassifyResult(
				plainTextToEditorHtml(normalizeComplainPlain(textOrEmpty(cap, "complain", "c", "C", "Complain"))),
				plainTextToEditorHtml(normalizeActionPlain(textOrEmpty(cap, "action", "a", "A", "Action"))),
				plainTextToEditorHtml(normalizeRecordPlain(textOrEmpty(cap, "record", "r", "R", "Record"))),
				plainTextToEditorHtml(normalizePlanPlain(textOrEmpty(cap, "plan", "p", "P", "Plan"))),
				"",
				"");
	}

	private String requestLlmClassifyText(String userPrompt, boolean strict, String providerOverride, Map<String, Object> responseSchema, Long franchiseId) throws Exception {
		LlmProvider resolvedProvider = resolveCapLlmProvider(providerOverride);
		String apiKey = resolveCapApiKey(resolvedProvider, franchiseId);
		if (resolvedProvider == LlmProvider.OPENAI) {
			Map<String, Object> body = new LinkedHashMap<>();
			String model = (openAiModel == null || openAiModel.isBlank()) ? DEFAULT_OPENAI_MODEL : openAiModel;
			body.put("model", model);
			body.put("temperature", strict ? 0.0 : 0.05);
			body.put("response_format", Map.of("type", "json_object"));
			body.put("messages", List.of(
					Map.of("role", "system", "content", SYSTEM_PROMPT),
					Map.of("role", "user", "content", userPrompt)
			));
			String json = llmGatewayRouter.chatJson(LlmRequestSpec.builder()
							.provider(LlmProvider.OPENAI)
							.baseUrl("https://api.openai.com")
							.path("/v1/chat/completions")
							.apiKey(apiKey)
							.model(model)
							.timeoutMs(Duration.ofMinutes(5).toMillis())
							.retryPolicy(LlmRetryPolicy.builder()
									.maxAttempts(LLM_MAX_RETRIES)
									.initialBackoffMs(LLM_RETRY_BASE_DELAY_MS)
									.maxBackoffMs(5000L)
									.build())
							.requestBody(body)
							.build())
					.getRawJson();
			if (json == null || json.isBlank()) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST, "분류 응답이 비어 있습니다.");
			}
			JsonNode root = objectMapper.readTree(json);
			JsonNode choice = root.path("choices").path(0).path("message").path("content");
			if (choice.isMissingNode() || choice.asText("").isBlank()) {
				log.warn("[consultation-cap] unexpected openai body={}", json);
				throw new CommonException(ExceptionCode.INVALID_REQUEST, "분류 응답 형식이 올바르지 않습니다.");
			}
			return choice.asText("");
		}
		if (resolvedProvider == LlmProvider.CLAUDE) {
			Map<String, Object> body = new LinkedHashMap<>();
			String model = (claudeModel == null || claudeModel.isBlank()) ? DEFAULT_CLAUDE_MODEL : claudeModel;
			body.put("model", model);
			body.put("max_tokens", MAX_COMPLETION_TOKENS);
			body.put("temperature", strict ? 0.0 : 0.05);
			body.put("system", SYSTEM_PROMPT);
			body.put("messages", List.of(Map.of("role", "user", "content", userPrompt)));
			return llmGatewayRouter.chatJson(LlmRequestSpec.builder()
							.provider(LlmProvider.CLAUDE)
							.baseUrl(CLAUDE_BASE_URL)
							.path(CLAUDE_MESSAGES_PATH)
							.apiKey(apiKey)
							.model(model)
							.timeoutMs(claudeReadTimeoutMs)
							.retryPolicy(LlmRetryPolicy.builder()
									.maxAttempts(LLM_MAX_RETRIES)
									.initialBackoffMs(LLM_RETRY_BASE_DELAY_MS)
									.maxBackoffMs(5000L)
									.build())
							.requestBody(body)
							.build())
					.getContent();
		}

		Map<String, Object> body = new LinkedHashMap<>();
		String model = (geminiModel == null || geminiModel.isBlank()) ? DEFAULT_MODEL : geminiModel;
		body.put("systemInstruction", Map.of(
				"parts", List.of(Map.of("text", SYSTEM_PROMPT))));
		body.put("contents", List.of(
				Map.of("role", "user",
						"parts", List.of(Map.of("text", userPrompt)))));
		body.put("generationConfig", Map.of(
				"temperature", strict ? 0.0 : 0.05,
				"maxOutputTokens", MAX_COMPLETION_TOKENS,
				"responseMimeType", "application/json",
				"responseSchema", responseSchema));

		String geminiKey = apiKey == null ? "" : apiKey.trim();
		String json = llmGatewayRouter.chatJson(LlmRequestSpec.builder()
						.provider(LlmProvider.GEMINI)
						.baseUrl("https://generativelanguage.googleapis.com")
						.path("/v1beta/models/" + model + ":generateContent?key=" + geminiKey)
						.apiKey(apiKey)
						.model(model)
						.timeoutMs(Duration.ofMinutes(5).toMillis())
						.retryPolicy(LlmRetryPolicy.builder()
								.maxAttempts(LLM_MAX_RETRIES)
								.initialBackoffMs(LLM_RETRY_BASE_DELAY_MS)
								.maxBackoffMs(5000L)
								.build())
						.requestBody(body)
						.build())
				.getRawJson();
		if (json == null || json.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, "분류 응답이 비어 있습니다.");
		}
		JsonNode root = objectMapper.readTree(json);
		JsonNode choice = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
		if (choice.isMissingNode() || choice.asText("").isBlank()) {
			log.warn("[consultation-cap] unexpected gemini body={}", json);
			throw new CommonException(ExceptionCode.INVALID_REQUEST, "분류 응답 형식이 올바르지 않습니다.");
		}
		return choice.asText("");
	}

	/**
	 * CARP용 API 키 해석.
	 * <ul>
	 *   <li>USE_FRANCHISE_STT_KEY_FROM_DB=false → yml {@code consultation.cap.*}</li>
	 *   <li>USE_FRANCHISE_STT_KEY_FROM_DB=true → {@code franchise_stt_key} DB만 (provider별 빈 값이면 yml 폴백 없음)</li>
	 * </ul>
	 */
	private String resolveCapApiKey(LlmProvider provider, Long franchiseId) {
		// --- [A] 기존: application.yml consultation.cap.* ---
		String ymlKey = switch (provider) {
			case OPENAI -> openAiApiKey;
			case CLAUDE -> claudeApiKey;
			default -> geminiApiKey;
		};
		if (!USE_FRANCHISE_STT_KEY_FROM_DB) {
			return ymlKey;
		}

		// --- [B] DB: franchise_stt_key — 등록된 provider 키만 사용 ---
		if (franchiseId == null) {
			log.warn("[consultation-cap] DB 키 모드인데 franchiseId 없음. provider={}", provider);
			return "";
		}
		FranchiseSttKey row = franchiseMapper.getFranchiseSttKey(franchiseId);
		if (row == null) {
			log.warn("[consultation-cap] franchise_stt_key 없음 franchiseId={} provider={}", franchiseId, provider);
			return "";
		}
		String dbKey = switch (provider) {
			case OPENAI -> row.getChatgptKey();
			case CLAUDE -> row.getClaudeKey();
			default -> row.getGeminiKey();
		};
		if (dbKey == null || dbKey.isBlank()) {
			log.warn("[consultation-cap] DB 키 비어 있음 franchiseId={} provider={}", franchiseId, provider);
			return "";
		}
		return dbKey.trim();
	}

	private LlmProvider resolveCapLlmProvider(String providerOverride) {
		String provider = (providerOverride == null || providerOverride.isBlank())
				? llmProvider
				: providerOverride;
		if (provider == null || provider.isBlank()) {
			return LlmProvider.GEMINI;
		}
		String normalized = provider.trim();
		if ("openai".equalsIgnoreCase(normalized)) {
			return LlmProvider.OPENAI;
		}
		if ("claude".equalsIgnoreCase(normalized)) {
			return LlmProvider.CLAUDE;
		}
		return LlmProvider.GEMINI;
	}

	private String resolveEffectiveProvider(String providerOverride) {
		if (providerOverride != null && !providerOverride.isBlank()) {
			return providerOverride.trim();
		}
		return (llmProvider == null || llmProvider.isBlank()) ? DEFAULT_PROVIDER : llmProvider.trim();
	}

	private String resolveEffectiveModel(String providerOverride) {
		LlmProvider provider = resolveCapLlmProvider(providerOverride);
		if (provider == LlmProvider.OPENAI) {
			return (openAiModel == null || openAiModel.isBlank()) ? DEFAULT_OPENAI_MODEL : openAiModel;
		}
		if (provider == LlmProvider.CLAUDE) {
			return (claudeModel == null || claudeModel.isBlank()) ? DEFAULT_CLAUDE_MODEL : claudeModel;
		}
		return (geminiModel == null || geminiModel.isBlank()) ? DEFAULT_MODEL : geminiModel;
	}

	private boolean isOpenAiProvider(String providerOverride) {
		return "openai".equalsIgnoreCase(resolveEffectiveProvider(providerOverride));
	}

	private static Map<String, Object> carpResponseSchema() {
		return Map.of(
				"type", "OBJECT",
				"required", List.of("C", "A", "R", "P"),
				"properties", Map.of(
						"C", Map.of("type", "ARRAY", "items", Map.of("type", "STRING")),
						"A", Map.of("type", "ARRAY", "items", Map.of("type", "STRING")),
						"R", Map.of("type", "ARRAY", "items", Map.of("type", "STRING")),
						"P", Map.of("type", "ARRAY", "items", Map.of("type", "STRING"))));
	}

	private static Map<String, Object> speakerListenerResponseSchema() {
		return Map.of(
				"type", "OBJECT",
				"required", List.of("speakerText", "listenerText"),
				"properties", Map.of(
						"speakerText", Map.of("type", "ARRAY", "items", Map.of("type", "STRING")),
						"listenerText", Map.of("type", "ARRAY", "items", Map.of("type", "STRING"))));
	}

	private static boolean isTooShort(CapClassifyResult result, int inputLength, int minTargetLength) {
		String merged = htmlToPlain(result.complain())
				+ htmlToPlain(result.action())
				+ htmlToPlain(result.record())
				+ htmlToPlain(result.plan());
		int outLen = merged.replaceAll("\\s+", "").length();
		int threshold = Math.max(Math.min(minTargetLength, (int) Math.floor(inputLength * 0.11)), 120);
		return outLen < threshold;
	}

	private static int outputLength(CapClassifyResult result) {
		String merged = htmlToPlain(result.complain())
				+ htmlToPlain(result.action())
				+ htmlToPlain(result.record())
				+ htmlToPlain(result.plan());
		return merged.replaceAll("\\s+", "").length();
	}

	private static boolean hasMeaningfulContent(CapClassifyResult retried) {
		int retryOutputLength = outputLength(retried);
		if (retryOutputLength < 80) {
			return false;
		}
		int nonEmptySections = 0;
		if (!htmlToPlain(retried.complain()).trim().isEmpty()) {
			nonEmptySections++;
		}
		if (!htmlToPlain(retried.action()).trim().isEmpty()) {
			nonEmptySections++;
		}
		if (!htmlToPlain(retried.record()).trim().isEmpty()) {
			nonEmptySections++;
		}
		if (!htmlToPlain(retried.plan()).trim().isEmpty()) {
			nonEmptySections++;
		}
		return nonEmptySections >= 2;
	}

	private static boolean isConversationalLeak(CapClassifyResult result) {
		String merged = (htmlToPlain(result.complain()) + "\n"
				+ htmlToPlain(result.action()) + "\n"
				+ htmlToPlain(result.record()) + "\n"
				+ htmlToPlain(result.plan())).trim();
		if (merged.isBlank()) {
			return true;
		}
		String[] lines = merged.split("\\R+");
		int nonEmpty = 0;
		int conversational = 0;
		for (String raw : lines) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			nonEmpty++;
			boolean chattyStarter = line.matches("^(네|예|아니요|어|음|자|그럼|그러면|근데|그래서)[,\\s].*");
			boolean qaLike = line.contains("?") || line.contains("요?");
			boolean firstPerson = containsAny(line, "제가", "저는", "저희", "들려드릴게", "설명드릴게", "해드릴게");
			if (chattyStarter || qaLike || firstPerson) {
				conversational++;
			}
		}
		return nonEmpty > 0 && ((double) conversational / (double) nonEmpty) >= 0.30;
	}

	private static boolean isImbalanced(CapClassifyResult result) {
		int complainLen = htmlToPlain(result.complain()).replaceAll("\\s+", "").length();
		int actionLen = htmlToPlain(result.action()).replaceAll("\\s+", "").length();
		int recordLen = htmlToPlain(result.record()).replaceAll("\\s+", "").length();
		int planLen = htmlToPlain(result.plan()).replaceAll("\\s+", "").length();
		int total = complainLen + actionLen + recordLen + planLen;
		if (total == 0) {
			return true;
		}
		int nonEmptyCount = 0;
		if (complainLen > 0) nonEmptyCount++;
		if (actionLen > 0) nonEmptyCount++;
		if (recordLen > 0) nonEmptyCount++;
		if (planLen > 0) nonEmptyCount++;
		int max = Math.max(Math.max(complainLen, actionLen), Math.max(recordLen, planLen));
		return nonEmptyCount < 2 || ((double) max / (double) total) > 0.85;
	}

	private static boolean isPlanDominant(CapClassifyResult result, int inputLength) {
		int complainLen = htmlToPlain(result.complain()).replaceAll("\\s+", "").length();
		int actionLen = htmlToPlain(result.action()).replaceAll("\\s+", "").length();
		int recordLen = htmlToPlain(result.record()).replaceAll("\\s+", "").length();
		int planLen = htmlToPlain(result.plan()).replaceAll("\\s+", "").length();
		int total = complainLen + actionLen + recordLen + planLen;
		if (total < 400) {
			return false;
		}
		double planShare = (double) planLen / (double) total;
		boolean dominatesSections = planLen > (complainLen + actionLen + recordLen);
		boolean tooLongVsInput = inputLength >= 1000 && ((double) planLen / (double) inputLength) > 0.45;
		return planShare > 0.55 || dominatesSections || tooLongVsInput;
	}

	private static String[] splitTranscriptForFallback(String transcript) {
		String normalized = transcript == null ? "" : transcript
				.replace("\r\n", "\n")
				.replace('\r', '\n');
		String[] chunks = normalized.split("\\n+|(?<=[.!?])\\s+|(?<=요)\\s+|(?<=니다)\\s+|(?<=함)\\s+");
		return chunks.length > 0 ? chunks : new String[] { normalized };
	}

	private static CapClassifyResult withSeparatedTranscript(CapClassifyResult result, SpeakerListenerText separated) {
		SpeakerListenerText safeSeparated = separated == null ? new SpeakerListenerText("", "") : separated;
		if (result == null) {
			return new CapClassifyResult("<p></p>", "<p></p>", "<p></p>", "<p></p>",
					safeSeparated.speakerText(), safeSeparated.listenerText());
		}
		return new CapClassifyResult(
				result.complain(),
				result.action(),
				result.record(),
				result.plan(),
				safeSeparated.speakerText(),
				safeSeparated.listenerText());
	}

	private static SpeakerListenerText splitSpeakerListenerFallback(String transcript) {
		StringBuilder speaker = new StringBuilder();
		StringBuilder listener = new StringBuilder();
		for (String sentence : splitTranscriptForFallback(transcript)) {
			String line = sentence == null ? "" : sentence.trim();
			if (line.length() < 2) {
				continue;
			}
			String role = resolveSpeakerListenerRole(line);
			if ("speaker".equals(role)) {
				appendLine(speaker, line);
			} else {
				appendLine(listener, line);
			}
		}

		String speakerText = normalizeSeparatedPlain(speaker.toString());
		String listenerText = normalizeSeparatedPlain(listener.toString());
		if (speakerText.isBlank() && listenerText.isBlank()) {
			listenerText = normalizeSeparatedPlain(transcript);
		}
		return normalizeSpeakerListenerRoles(new SpeakerListenerText(speakerText, listenerText));
	}

	private static String resolveSpeakerListenerRole(String line) {
		if (line.matches(".*(제가|저희가).*?(충전|체크|확인|해보|해 봐|하겠|놓을|이동|교체|설명|진행|올려|내려|저장|연결|찾아|잡아|드릴|드리|봐 드릴).*")) {
			return "speaker";
		}
		if (line.matches(".*(제일 불편|TV를 보|덜 들리|정확하게 인지|말귀|못 알아듣|왜 .*못).*")) {
			return "listener";
		}
		int listenerScore = customerCueScore(line);
		int speakerScore = counselorCueScore(line);
		if (speakerScore > listenerScore) {
			return "speaker";
		}
		if (listenerScore > speakerScore) {
			return "listener";
		}
		if (line.matches(".*(드립니다|드릴게요|드릴게|해드릴게요|해드릴게|도와드릴게요|말씀드릴게요|확인해보겠습니다).*")) {
			return "speaker";
		}
		if (line.matches(".*(되실까요|괜찮으실까요|맞으실까요|오실 수|방문 가능|예약 가능|하셨잖아요|하셨었는데|하시면|되세요|됩니다|거예요|겁니다).*")) {
			return "speaker";
		}
		return "listener";
	}

	private static int counselorCueScore(String text) {
		return countAny(text,
				"고객님", "선생님", "안내", "설명", "조정", "피팅", "세팅", "검사", "점검", "확인", "추천", "권유",
				"해드", "드릴", "도와드", "안내드", "말씀드", "확인해드", "오시면", "방문하시면", "예약해", "예약 도와",
				"진행", "착용해", "연락드", "보내드", "접수", "센터", "가능하세요", "가능하실까요", "괜찮으세요", "맞으세요",
				"되실까요", "방문 가능", "예약 가능", "나와 있는 거고요", "부품입니다", "제품이고요", "표기입니다",
				"구성품", "사용하시", "하시면", "해주시는", "됩니다", "되세요", "보시면", "나옵니다", "들리시나요",
				"눌러주시면", "무상", "비용이 발생", "추가 비용", "전용", "충전", "어댑터", "충전선", "주문하신", "생산된 제품",
				"자동으로", "꺼지고요", "켜집니다", "소모품", "교체", "잔량", "초록불", "빨간불", "노란불", "바람 소리",
				"중추청각", "CAPD", "청각 처리", "체크", "변화가 있는지", "나쁘지 않은 수준");
	}

	private static int customerCueScore(String text) {
		return countAny(text,
				"불편", "아파", "통증", "안 들", "안들", "잘 안", "잡음", "울림", "이명", "문의", "궁금",
				"해주세요", "해 주세요", "가능할까요", "어떻게", "왜", "저희", "우리",
				"어머니", "아버지", "보호자", "배우자", "엄마", "아빠", "착용하면", "끼면", "사용하면", "들려요", "안 들려요",
				"갈게요", "가겠습니다", "좋아요", "오후가", "오전이", "예약하고", "예약하려고", "TV를", "덜 들리",
				"막으면", "정확하게", "인지", "소리 크기", "말귀", "못 알아", "나쁘지 않다고요");
	}

	private static String resolveFallbackBucket(String line) {
		if (containsAny(line, "불편", "아파", "통증", "문의", "요청", "잘 안", "안 들", "어지", "울림", "삐", "잡음", "불만")) {
			return "complain";
		}
		if (containsAny(line, "조정", "피팅", "안내", "설명", "권유", "시연", "교육", "착용법", "세팅", "프로그램")) {
			return "action";
		}
		if (containsAny(line, "예약", "재방문", "재내원", "추후", "다음 방문", "다음 내원", "예정", "계획", "추적", "권장")) {
			return "plan";
		}
		return "record";
	}

	private static String htmlToPlain(String html) {
		if (html == null || html.isBlank()) {
			return "";
		}
		return html.replace("<p>", "")
				.replace("</p>", "")
				.replace("<br />", "\n")
				.replace("<br/>", "\n")
				.replace("<br>", "\n");
	}

	private static boolean containsAny(String text, String... keywords) {
		for (String keyword : keywords) {
			if (text.contains(keyword)) {
				return true;
			}
		}
		return false;
	}

	private static int countAny(String text, String... keywords) {
		int count = 0;
		for (String keyword : keywords) {
			if (text.contains(keyword)) {
				count++;
			}
		}
		return count;
	}

	private static void appendLine(StringBuilder sb, String line) {
		if (sb.length() > 0) {
			sb.append('\n');
		}
		sb.append(line);
	}

	private static String textOrEmpty(JsonNode cap, String... fields) {
		for (String field : fields) {
			JsonNode n = cap.path(field);
			if (n.isMissingNode() || n.isNull()) {
				continue;
			}
			if (n.isTextual()) {
				String text = n.asText("");
				if (text != null && !text.isBlank()) {
					return text;
				}
			}
			if (n.isArray()) {
				StringBuilder merged = new StringBuilder();
				for (JsonNode item : n) {
					String text = item == null ? "" : item.asText("").trim();
					if (text.isBlank()) {
						continue;
					}
					if (merged.length() > 0) {
						merged.append('\n');
					}
					merged.append(text);
				}
				if (merged.length() > 0) {
					return merged.toString();
				}
			}
		}
		return "";
	}

	private JsonNode parseCapJsonNode(String rawText) throws IOException {
		String text = sanitizeModelJsonText(rawText);
		if (text.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, " 분류 응답이 비어 있습니다.");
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

	private static String sanitizeModelJsonText(String rawText) {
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

	private static String extractLikelyJsonObject(String text) {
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

	private static String plainTextToEditorHtml(String plain) {
		if (plain == null || plain.isBlank()) {
			return "<p></p>";
		}
		String esc = HtmlUtils.htmlEscape(plain.trim());
		esc = applyInlineMarkdownAfterEscape(esc);
		return "<p>" + esc.replace("\n", "<br />") + "</p>";
	}

	private static String normalizeSeparatedPlain(String plain) {
		if (plain == null || plain.isBlank()) {
			return "";
		}
		String normalized = plain
				.replace("\r\n", "\n")
				.replace('\r', '\n')
				.replaceAll("^[\\-•]+\\s*", "")
				.trim();
		if (normalized.isBlank()) {
			return "";
		}
		return normalizeAsBulletLines(normalized, 40);
	}

	private static boolean isBlank(String text) {
		return text == null || text.isBlank();
	}

	private static String applyInlineMarkdownAfterEscape(String escaped) {
		if (escaped == null || escaped.isEmpty()) {
			return "";
		}
		String s = MD_BOLD.matcher(escaped).replaceAll("<strong>$1</strong>");
		return MD_UNDERLINE.matcher(s).replaceAll("<u>$1</u>");
	}

	private static String normalizeSectionPlain(String plain) {
		if (plain == null) {
			return "";
		}
		String trimmed = plain.trim();
		if (trimmed.isBlank()) {
			return "";
		}
		return normalizeAsBulletLines(trimmed, 20);
	}

	private static String normalizeRecordPlain(String plain) {
		String normalized = normalizeSectionPlain(plain);
		if (normalized.isBlank()) {
			return "";
		}

		String[] lines = normalized.split("\\R+");
		StringBuilder filtered = new StringBuilder();
		int kept = 0;
		for (String raw : lines) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			boolean objective = line.matches(".*\\d.*")
					|| containsAny(line, "dB", "검사", "측정", "결과", "수치", "가격", "원", "모델", "브랜드", "청력", "기록", "소견", "착용");
			boolean noisy = containsAny(line, "그래서", "근데", "그냥", "음...", "아...", "이제", "일단", "사실", "정말", "느낌");
			if (!objective && noisy) {
				continue;
			}
			if (!objective && line.length() < 18) {
				continue;
			}
			if (filtered.length() > 0) {
				filtered.append('\n');
			}
			filtered.append(line);
			kept++;
			if (kept >= 6) {
				break;
			}
		}

		if (filtered.length() > 0) {
			return normalizeAsBulletLines(filtered.toString(), 20);
		}
		return normalizeAsBulletLines(normalized, 20);
	}

	private static String normalizeComplainPlain(String plain) {
		String normalized = normalizeAsBulletLines(plain, 10);
		if (normalized.isBlank()) {
			return "";
		}

		String[] lines = normalized.split("\\R+");
		StringBuilder filtered = new StringBuilder();
		int kept = 0;
		for (String raw : lines) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			boolean complainLike = containsAny(line,
					"불편", "안 들", "안들", "잘 안", "잡음", "이명", "울림", "답답", "아프", "혼란", "헷갈", "어려", "힘들");
			boolean nonComplainLike = containsAny(line,
					"설명", "안내", "권유", "추천", "검사", "결과", "데시벨", "dB", "브랜드", "가격", "예약", "체험", "방문", "계획");
			if (!complainLike) {
				continue;
			}
			if (nonComplainLike && !containsAny(line, "불편", "안 들", "안들", "잡음", "아프")) {
				continue;
			}
			if (filtered.length() > 0) {
				filtered.append('\n');
			}
			filtered.append(line);
			kept++;
			if (kept >= 6) {
				break;
			}
		}

		if (filtered.length() > 0) {
			return filtered.toString();
		}
		return normalizeAsBulletLines(normalized, 20);
	}

	private static String normalizeActionPlain(String plain) {
		String normalized = normalizeAsBulletLines(plain, 30);
		if (normalized.isBlank()) {
			return "";
		}
		String[] lines = normalized.split("\\R+");
		StringBuilder filtered = new StringBuilder();
		int kept = 0;
		for (String raw : lines) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			boolean actionLike = containsAny(line, "설명", "안내", "권유", "추천", "세팅", "조정", "피팅", "체험", "비교", "프로그램", "점검", "검사");
			boolean noisy = containsAny(line, "저는", "제가", "그러면", "자 ", "어 ", "음 ", "네 ", "일단", "혹시");
			if (!actionLike) {
				continue;
			}
			if (noisy && line.length() < 18) {
				continue;
			}
			if (filtered.length() > 0) {
				filtered.append('\n');
			}
			filtered.append(line);
			kept++;
			if (kept >= 8) {
				break;
			}
		}
		if (filtered.length() > 0) {
			return filtered.toString();
		}
		return normalizeAsBulletLines(normalized, 20);
	}

	private static String normalizePlanPlain(String plain) {
		String normalized = normalizeAsBulletLines(plain, 30);
		if (normalized.isBlank()) {
			return "";
		}
		String[] lines = normalized.split("\\R+");
		StringBuilder filtered = new StringBuilder();
		int kept = 0;
		for (String raw : lines) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			boolean planLike = containsAny(line, "예약", "재방문", "점검", "체험", "진행", "예정", "권장", "방문", "검사", "결정", "구매");
			if (!planLike) {
				continue;
			}
			if (filtered.length() > 0) {
				filtered.append('\n');
			}
			filtered.append(line);
			kept++;
			if (kept >= 6) {
				break;
			}
		}
		if (filtered.length() > 0) {
			return filtered.toString();
		}
		return normalizeAsBulletLines(normalized, 20);
	}

	private static String normalizeAsBulletLines(String text, int maxLines) {
		String normalized = text == null ? "" : text.trim();
		if (normalized.isBlank()) {
			return "";
		}
		String[] parts = normalized.split("\\R+|(?<=[.!?])\\s+|(?<=요)\\s+|(?<=니다)\\s+|(?<=함)\\s+|•\\s*|-\\s*");
		StringBuilder out = new StringBuilder();
		java.util.LinkedHashSet<String> seen = new java.util.LinkedHashSet<>();
		int limit = Math.max(1, maxLines);
		for (String raw : parts) {
			String line = raw == null ? "" : raw.trim();
			if (line.isBlank()) {
				continue;
			}
			line = line.replaceAll("\\s+", " ");
			line = line.replaceAll("^[\\-•]+\\s*", "");
			if (line.length() < 3) continue;
			if (!seen.add(line)) {
				continue;
			}
			if (out.length() > 0) {
				out.append('\n');
			}
			out.append(line);
			if (seen.size() >= limit) {
				break;
			}
		}
		return out.length() > 0 ? out.toString() : normalized;
	}

	private static String loadPromptTemplate() {
		Resource resource = new org.springframework.core.io.ClassPathResource("prompt/stt.txt");
		try {
			return StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8).trim();
		} catch (IOException e) {
			throw new IllegalStateException("prompt/stt.txt 프롬프트 파일을 읽을 수 없습니다.", e);
		}
	}
}
