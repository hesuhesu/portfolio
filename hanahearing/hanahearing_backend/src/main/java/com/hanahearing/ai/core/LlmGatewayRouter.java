package com.hanahearing.ai.core;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** provider 라우팅만 담당하고, 실제 HTTP 호출은 구현체에 위임한다. */
@Slf4j
@Component
public class LlmGatewayRouter {

	private final Map<LlmProvider, LlmGateway> gateways = new EnumMap<>(LlmProvider.class);

	public LlmGatewayRouter(List<LlmGateway> gatewayList) {
		for (LlmGateway gateway : gatewayList) {
			gateways.put(gateway.provider(), gateway);
		}
	}

	public LlmRawResponse chatJson(LlmRequestSpec requestSpec) {
		if (requestSpec == null || requestSpec.getProvider() == null) {
			throw new LlmGatewayException(LlmErrorCode.INVALID_RESPONSE, "LLM provider 정보가 없습니다.");
		}
		LlmGateway gateway = gateways.get(requestSpec.getProvider());
		if (gateway == null) {
			throw new LlmGatewayException(LlmErrorCode.UNKNOWN,
					"지원하지 않는 LLM provider: " + requestSpec.getProvider());
		}
		log.info("[ai-gateway] LLM 요청 provider={} model={}", requestSpec.getProvider(), requestSpec.getModel());
		return gateway.chatJson(requestSpec);
	}
}
