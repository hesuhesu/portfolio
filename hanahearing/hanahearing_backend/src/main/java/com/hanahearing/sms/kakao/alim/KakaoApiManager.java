package com.hanahearing.sms.kakao.alim;

import static com.hanahearing.common.utils.ParsingUtils.parseJsonToObject;

import com.hanahearing.sms.kakao.KakaoApiInitializer;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoMessageCancelResponse;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoMessageSendResponse;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoTemplateListResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
@Slf4j
public class KakaoApiManager {

	private final WebClient webClient;

	private static final int ALIGO_SUCCESS_CODE = 0;

	/** 카카오 알림톡 취소 API 성공 코드 (전송 API의 0과 다름). */
	private static final int ALIGO_CANCEL_SUCCESS_CODE = 1;

	public KakaoMessageSendResponse sendKakaoMessage(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(KakaoApiInitializer.getKakaoSendUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Kakao Message API call failed (network): {}", error.getMessage()))
				.block();

		log.info("[SMS] Kakao Message raw response: {}", res);
		KakaoMessageSendResponse response = parseJsonToObject(res, KakaoMessageSendResponse.class);
		if (response.getCode() == null || response.getCode() != ALIGO_SUCCESS_CODE) {
			log.error("[SMS] Kakao Message API FAILED: code={}, message={}, requestSummary={}",
					response.getCode(), response.getMessage(), summarizeFormData(formData));
		}
		return response;
	}

	public KakaoTemplateListResponse getTemplateList(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(KakaoApiInitializer.getKakaoTemplateListUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Kakao Template List API call failed (network): {}", error.getMessage()))
				.block();

		log.info("[SMS] Kakao Template List raw response: {}", res);
		KakaoTemplateListResponse response = parseJsonToObject(res, KakaoTemplateListResponse.class);
		if (response.getCode() == null || response.getCode() != ALIGO_SUCCESS_CODE) {
			log.error("[SMS] Kakao Template List API FAILED: code={}, message={}, requestSummary={}",
					response.getCode(), response.getMessage(), summarizeFormData(formData));
		}
		return response;
	}

	public KakaoMessageCancelResponse cancelKakaoMessage(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(KakaoApiInitializer.getKakaoCancelUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Kakao Cancel API call failed (network): {}", error.getMessage()))
				.block();

		log.info("[SMS] Kakao Cancel raw response: {}", res);
		KakaoMessageCancelResponse response = parseJsonToObject(res, KakaoMessageCancelResponse.class);
		if (response.getCode() == null || response.getCode() != ALIGO_CANCEL_SUCCESS_CODE) {
			log.error("[SMS] Kakao Cancel API FAILED: code={}, message={}",
					response.getCode(), response.getMessage());
		}
		return response;
	}

	private String summarizeFormData(LinkedMultiValueMap<String, String> formData) {
		return String.format("{senderkey=%s, tpl_code=%s, sender=%s, receiver_1=%s, testMode=%s}",
				mask(formData.getFirst("senderkey")),
				formData.getFirst("tpl_code"),
				formData.getFirst("sender"),
				mask(formData.getFirst("receiver_1")),
				formData.getFirst("testMode"));
	}

	private String mask(String value) {
		if (value == null || value.length() <= 4) {
			return value == null ? "null" : "*".repeat(value.length());
		}
		return value.substring(0, 4) + "*".repeat(Math.max(0, value.length() - 4));
	}
}
