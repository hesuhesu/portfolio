package com.hanahearing.customer.service.callai.support;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import org.junit.jupiter.api.Test;

class CallAiLlmJsonParserTest {

	private final ObjectMapper objectMapper = new ObjectMapper();

	@Test
	void parseTree_plainObject() throws Exception {
		JsonNode n = CallAiLlmJsonParser.parseTree(objectMapper, "{\"a\":1}");
		assertThat(n.path("a").asInt()).isEqualTo(1);
	}

	@Test
	void parseTree_jsonFence() throws Exception {
		JsonNode n = CallAiLlmJsonParser.parseTree(objectMapper,
				"```json\n{\"x\":\"y\"}\n```");
		assertThat(n.path("x").asText()).isEqualTo("y");
	}

	@Test
	void parseTree_leadingJunk() throws Exception {
		JsonNode n = CallAiLlmJsonParser.parseTree(objectMapper,
				"Here you go: {\"k\": true} thanks");
		assertThat(n.path("k").asBoolean()).isTrue();
	}

	@Test
	void parseTree_trailingJunkAfterObject() throws Exception {
		JsonNode n = CallAiLlmJsonParser.parseTree(objectMapper,
				"{\"a\":2} trailing prose");
		assertThat(n.path("a").asInt()).isEqualTo(2);
	}

	@Test
	void parseTree_nestedStringJson() throws Exception {
		JsonNode n = CallAiLlmJsonParser.parseTree(objectMapper,
				"{\"inner\": \"{\\\"z\\\":3}\"}");
		assertThat(n.path("z").isMissingNode()).isTrue();
		assertThat(n.path("inner").asText()).contains("z");
	}

	@Test
	void parseTree_empty_fails() {
		assertThatThrownBy(() -> CallAiLlmJsonParser.parseTree(objectMapper, "   "))
				.isInstanceOf(IOException.class);
	}
}
