package com.hanahearing.consultation.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmRawResponse;
import com.hanahearing.exception.CommonException;
import com.hanahearing.stt.SttTranscriptRefineGlossaryLoader;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class ConsultationTranscriptRefineServiceTest {

	private static final String CALL_AI_SAMPLE = """
			DBID: 260429150645698744
			RecordId: 0
			GeneratedAt: 2026-04-30 16:20:18

			[0~4700][수신] 네 부청1 센터입니다
			[2500~6700][발신] 안녕하세요 하나혀리입니다
			""";

	@Mock
	private LlmGatewayRouter llmGatewayRouter;

	@Mock
	private SttTranscriptRefineGlossaryLoader glossaryLoader;

	private ConsultationTranscriptRefineService service;

	@BeforeEach
	void setUp() throws Exception {
		service = new ConsultationTranscriptRefineService(llmGatewayRouter, glossaryLoader);
		service.loadCallAiPrompt();
		ReflectionTestUtils.setField(service, "refineClaudeApiKey", "test-api-key");
		ReflectionTestUtils.setField(service, "refineEnabled", true);
		ReflectionTestUtils.setField(service, "maxTranscriptChars", 48_000);
		ReflectionTestUtils.setField(service, "refineClaudeReadTimeoutMs", 120_000L);
	}

	@Test
	void should_CountGlossaryEntries_ExcludingHeadersAndComments() {
		String glossary = """
				# comment
				==============================
				[1] section
				==============================
				포낙
				폰악 -> 포낙
				""";

		assertThat(ConsultationTranscriptRefineService.countGlossaryEntries(glossary)).isEqualTo(2);
	}

	@Test
	void should_LoadGlossaryFromLoader() {
		when(glossaryLoader.loadGlossary()).thenReturn("포낙\n폰악 -> 포낙");

		assertThat(glossaryLoader.loadGlossary()).contains("폰악 -> 포낙");
	}

	@Test
	void should_RefineCallAiTranscript_When_LlmSucceeds() {
		when(glossaryLoader.loadGlossary()).thenReturn("하나혀리 -> 하나히어링");
		when(llmGatewayRouter.chatJson(any())).thenReturn(LlmRawResponse.builder()
				.content(CALL_AI_SAMPLE.replace("하나혀리", "하나히어링").replace("부청1", "보청기"))
				.finishReason("end_turn")
				.build());

		String result = service.refineCallAiTranscript(CALL_AI_SAMPLE);

		assertThat(result).contains("하나히어링").contains("보청기");
	}

	@Test
	void should_Throw_When_ConsultationRefineLlmFails() {
		when(glossaryLoader.loadGlossary()).thenReturn("");
		when(llmGatewayRouter.chatJson(any())).thenThrow(new RuntimeException("llm down"));

		org.junit.jupiter.api.Assertions.assertThrows(
				CommonException.class,
				() -> service.refineTranscript("안녕하세요"));
	}

	@Test
	void should_Throw_When_FinishReasonIsMaxTokens() {
		when(glossaryLoader.loadGlossary()).thenReturn("");
		when(llmGatewayRouter.chatJson(any())).thenReturn(LlmRawResponse.builder()
				.content("앞부분만 보정된 문장")
				.finishReason("max_tokens")
				.build());

		org.junit.jupiter.api.Assertions.assertThrows(
				CommonException.class,
				() -> service.refineTranscript("앞부분만 보정된 문장보다 훨씬 긴 원문 상담 전사입니다."));
	}

	@Test
	void should_Throw_When_OutputSeverelyShortened() {
		when(glossaryLoader.loadGlossary()).thenReturn("");
		when(llmGatewayRouter.chatJson(any())).thenReturn(LlmRawResponse.builder()
				.content("짧음")
				.finishReason("end_turn")
				.build());

		org.junit.jupiter.api.Assertions.assertThrows(
				CommonException.class,
				() -> service.refineTranscript("이것은 원문 상담 전사로 길이가 결과보다 훨씬 깁니다."));
	}

	@Test
	void should_SplitIntoChunks_PreferNewlineBoundary() {
		String text = "aaaa\nbbbb\ncccc";
		assertThat(ConsultationTranscriptRefineService.splitIntoChunks(text, 6))
				.containsExactly("aaaa", "bbbb", "cccc");
	}

	@Test
	void should_RefineLongTranscript_InChunks() {
		when(glossaryLoader.loadGlossary()).thenReturn("");
		String part1 = "가".repeat(6_000) + "\n";
		String part2 = "나".repeat(6_000);
		String input = part1 + part2;

		when(llmGatewayRouter.chatJson(any()))
				.thenReturn(LlmRawResponse.builder()
						.content(part1.trim())
						.finishReason("end_turn")
						.build())
				.thenReturn(LlmRawResponse.builder()
						.content(part2)
						.finishReason("end_turn")
						.build());

		String result = service.refineTranscript(input);

		assertThat(result).contains("가").contains("나");
		verify(llmGatewayRouter, times(2)).chatJson(any());
	}

	@Test
	void shouldDetectMaxTokensFinishReason() {
		assertThat(ConsultationTranscriptRefineService.isOutputTruncated("max_tokens")).isTrue();
		assertThat(ConsultationTranscriptRefineService.isOutputTruncated("MAX_TOKENS")).isTrue();
		assertThat(ConsultationTranscriptRefineService.isOutputTruncated("length")).isTrue();
		assertThat(ConsultationTranscriptRefineService.isOutputTruncated("end_turn")).isFalse();
		assertThat(ConsultationTranscriptRefineService.isOutputTruncated(null)).isFalse();
	}
}
