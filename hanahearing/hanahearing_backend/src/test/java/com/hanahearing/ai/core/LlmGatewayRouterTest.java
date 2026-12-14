package com.hanahearing.ai.core;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Test;

class LlmGatewayRouterTest {

	@Test
	void chatJson_shouldRouteByProvider() {
		LlmGatewayRouter router = new LlmGatewayRouter(List.of(
				new StubGateway(LlmProvider.OPENAI, "openai-ok"),
				new StubGateway(LlmProvider.GEMINI, "gemini-ok"),
				new StubGateway(LlmProvider.CLAUDE, "claude-ok")));

		LlmRawResponse geminiResponse = router.chatJson(LlmRequestSpec.builder()
				.provider(LlmProvider.GEMINI)
				.retryPolicy(LlmRetryPolicy.builder().build())
				.build());
		assertEquals("gemini-ok", geminiResponse.getContent());

		LlmRawResponse claudeResponse = router.chatJson(LlmRequestSpec.builder()
				.provider(LlmProvider.CLAUDE)
				.retryPolicy(LlmRetryPolicy.builder().build())
				.build());
		assertEquals("claude-ok", claudeResponse.getContent());
	}

	@Test
	void chatJson_shouldFailWhenProviderMissing() {
		LlmGatewayRouter router = new LlmGatewayRouter(List.of());
		assertThrows(LlmGatewayException.class, () -> router.chatJson(null));
	}

	/** 테스트용 stub — provider 라우팅만 검증 */
	private static final class StubGateway implements LlmGateway {
		private final LlmProvider provider;
		private final String content;

		private StubGateway(LlmProvider provider, String content) {
			this.provider = provider;
			this.content = content;
		}

		@Override
		public LlmProvider provider() {
			return provider;
		}

		@Override
		public LlmRawResponse chatJson(LlmRequestSpec requestSpec) {
			return LlmRawResponse.builder()
					.provider(provider)
					.model("test")
					.rawJson("{}")
					.content(content)
					.build();
		}
	}
}
