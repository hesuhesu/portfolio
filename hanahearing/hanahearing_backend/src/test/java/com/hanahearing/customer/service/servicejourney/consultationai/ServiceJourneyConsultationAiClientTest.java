package com.hanahearing.customer.service.servicejourney.consultationai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmRawResponse;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

/** LLM 응답 파싱·templateItemId 화이트리스트 */
@ExtendWith(MockitoExtension.class)
class ServiceJourneyConsultationAiClientTest {

	private ServiceJourneyConsultationAiClient client;
	private LlmGatewayRouter llmGatewayRouter;

	@BeforeEach
	void setUp() throws Exception {
		llmGatewayRouter = mock(LlmGatewayRouter.class);
		ObjectMapper objectMapper = new ObjectMapper();
		ConsultationAiContextBuilder contextBuilder = new ConsultationAiContextBuilder();
		client = new ServiceJourneyConsultationAiClient(llmGatewayRouter, objectMapper, contextBuilder);
		client.loadPrompt();
		ReflectionTestUtils.setField(client, "openAiApiKey", "test-key");
		ReflectionTestUtils.setField(client, "openAiModel", "gpt-4o-mini");
	}

	@Test
	void evaluate_parsesPassAndFiltersUnknownTemplateId() throws Exception {
		when(llmGatewayRouter.chatJson(any()))
				.thenReturn(
						LlmRawResponse.builder()
								.content(
										"""
										{
										  "evaluations": [
										    {"templateItemId": 501, "is_passed": true, "reason": "ok"},
										    {"templateItemId": 999, "is_passed": true, "reason": "hallucination"}
										  ]
										}
										""")
								.build());

		List<ConsultationAiEvalCandidate> candidates =
				List.of(
						new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "기준", false));

		List<ConsultationAiEvalRow> rows =
				client.evaluate(ConsultationAiSnapshot.builder().complain("내용").build(), candidates);

		assertThat(rows).hasSize(1);
		assertThat(rows.get(0).templateItemId()).isEqualTo(501L);
		assertThat(rows.get(0).isPassed()).isTrue();
	}

	@Test
	void evaluate_missingApiKey_returnsEmpty() throws Exception {
		ReflectionTestUtils.setField(client, "openAiApiKey", "");
		List<ConsultationAiEvalRow> rows =
				client.evaluate(
						ConsultationAiSnapshot.builder().complain("x").build(),
						List.of(new ConsultationAiEvalCandidate(1L, 2L, 5, "l", "c", false)));
		assertThat(rows).isEmpty();
	}
}
