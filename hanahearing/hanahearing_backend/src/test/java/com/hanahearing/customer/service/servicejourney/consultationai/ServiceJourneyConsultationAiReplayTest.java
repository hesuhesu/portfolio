package com.hanahearing.customer.service.servicejourney.consultationai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.hanahearing.ai.core.LlmGateway;
import com.hanahearing.ai.core.LlmGatewayRouter;
import com.hanahearing.ai.core.LlmRawResponse;
import com.hanahearing.ai.core.LlmRequestSpec;
import com.hanahearing.ai.core.provider.OpenAiLlmGateway;
import com.hanahearing.customer.service.servicejourney.consultationai.criteria.AnosConsultationEvaluationCriteria;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.AnosEvaluableCriterionItem;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.reactive.function.client.WebClient;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * CSV로 뽑은 실제 상담 행을 운영과 같은 프롬프트·페이로드로 LLM에 보내고, 응답 JSON을 그대로 저장한다.
 * 환경변수 CONSULTATION_AI_REPLAY_INPUT(JSON 입력)과 CONSULTATION_CAP_OPENAI_API_KEY가 있을 때만 실행된다.
 */
class ServiceJourneyConsultationAiReplayTest {

	private static final String INPUT_ENV = "CONSULTATION_AI_REPLAY_INPUT";
	private static final String OUTPUT_ENV = "CONSULTATION_AI_REPLAY_OUTPUT";
	private static final String KEY_ENV = "CONSULTATION_CAP_OPENAI_API_KEY";
	private static final String MODEL = "gpt-4.1";
	private static final DateTimeFormatter DATE_FORMAT =
			DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SSS");

	@Test
	void replayConsultationRowsThroughProductionPrompt() throws Exception {
		String inputPath = System.getenv(INPUT_ENV);
		String outputPath = System.getenv(OUTPUT_ENV);
		String apiKey = System.getenv(KEY_ENV);
		Assumptions.assumeTrue(inputPath != null && !inputPath.isBlank(), INPUT_ENV + " 가 없어 건너뜀");
		Assumptions.assumeTrue(apiKey != null && !apiKey.isBlank(), KEY_ENV + " 가 없어 건너뜀");

		// 운영 Spring ObjectMapper와 같은 설정: JSR-310 모듈 등록, 날짜를 타임스탬프가 아닌 문자열로 직렬화
		ObjectMapper objectMapper =
				new ObjectMapper()
						.findAndRegisterModules()
						.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
		AnosConsultationEvaluationCriteria criteria = new AnosConsultationEvaluationCriteria(objectMapper);
		criteria.load();
		List<ConsultationAiEvalCandidate> candidates = buildCandidates(criteria.allItems());

		List<String> rawResponses = new ArrayList<>();
		LlmGatewayRouter router =
				new LlmGatewayRouter(
						List.<LlmGateway>of(new OpenAiLlmGateway(objectMapper, WebClient.builder()))) {
					@Override
					public LlmRawResponse chatJson(LlmRequestSpec requestSpec) {
						LlmRawResponse response = super.chatJson(requestSpec);
						rawResponses.add(response.getContent());
						return response;
					}
				};

		ServiceJourneyConsultationAiClient client =
				new ServiceJourneyConsultationAiClient(router, objectMapper, new ConsultationAiContextBuilder());
		client.loadPrompt();
		ReflectionTestUtils.setField(client, "openAiApiKey", apiKey.trim());
		ReflectionTestUtils.setField(client, "openAiModel", MODEL);

		JsonNode rows = objectMapper.readTree(Files.readString(Path.of(inputPath), StandardCharsets.UTF_8));
		ArrayNode output = objectMapper.createArrayNode();
		for (JsonNode row : rows) {
			ObjectNode result = output.addObject();
			result.put("consultation_id", row.path("consultation_id").asText());
			rawResponses.clear();
			try {
				List<ConsultationAiEvalRow> evaluations =
						client.evaluate(toSnapshot(row), candidates);
				result.put("raw_response", rawResponses.isEmpty() ? "" : rawResponses.get(0));
				ArrayNode parsed = result.putArray("evaluations");
				for (ConsultationAiEvalRow evaluation : evaluations) {
					ObjectNode item = parsed.addObject();
					item.put("templateItemId", evaluation.templateItemId());
					item.put("is_passed", evaluation.isPassed());
					item.put("reason", evaluation.reason());
				}
			} catch (Exception e) {
				result.put("error", e.toString());
			}
		}

		if (outputPath == null || outputPath.isBlank()) {
			outputPath = Path.of(inputPath).resolveSibling("replay-output.json").toString();
		}
		objectMapper.writerWithDefaultPrettyPrinter().writeValue(new File(outputPath), output);
		assertThat(output.size()).isEqualTo(rows.size());
	}

	/** 운영 기준 JSON 순서대로 템플릿 ID를 1..n 으로 부여한다. DB 템플릿 ID 대신 쓰는 로컬 키다. */
	private static List<ConsultationAiEvalCandidate> buildCandidates(List<AnosEvaluableCriterionItem> items) {
		List<ConsultationAiEvalCandidate> candidates = new ArrayList<>();
		for (int i = 0; i < items.size(); i++) {
			AnosEvaluableCriterionItem item = items.get(i);
			candidates.add(
					new ConsultationAiEvalCandidate(
							(long) (i + 1),
							(long) (i + 1),
							item.getStepNo(),
							item.getItemLabel(),
							item.getAcceptanceCriteria(),
							false));
		}
		return candidates;
	}

	private static ConsultationAiSnapshot toSnapshot(JsonNode row) {
		return ConsultationAiSnapshot.builder()
				.consultationId(row.path("consultation_id").asLong())
				.customerId(row.path("customer_id").asLong())
				.consultationDate(parseDate(text(row, "consultation_date")))
				.type1(text(row, "type1"))
				.type2(text(row, "type2"))
				.transcript(text(row, "transcript"))
				.complain(text(row, "complain"))
				.action(text(row, "action"))
				.record(text(row, "record"))
				.plan(text(row, "plan"))
				.build();
	}

	private static String text(JsonNode row, String field) {
		JsonNode node = row.path(field);
		return node.isNull() || node.isMissingNode() ? null : node.asText();
	}

	private static LocalDateTime parseDate(String value) {
		if (value == null || value.isBlank()) {
			return null;
		}
		return LocalDateTime.parse(value.trim(), DATE_FORMAT);
	}
}
