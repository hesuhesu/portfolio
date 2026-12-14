package com.hanahearing.sms.kakao.brand;

import static com.hanahearing.common.utils.ParsingUtils.parseJsonToObject;

import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.sms.kakao.brand.dto.response.BrandMessageSendResponse;
import com.hanahearing.sms.kakao.brand.dto.response.BrandTemplateCreateResponse;
import com.hanahearing.sms.kakao.brand.dto.response.BrandTemplateListResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
@Slf4j
public class BrandApiManager {

	private final WebClient webClient;

	/**
	 * 브랜드 메시지 API는 성공 코드가 1 (알림톡은 0).
	 */
	private static final int BRAND_SUCCESS_CODE = 1;

	public BrandTemplateCreateResponse createTemplate(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(BrandApiInitializer.getBrandTemplateCreateUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Brand Template Create API call failed (network): {}",
						error.getMessage()))
				.block();

		log.info("[SMS] Brand Template Create raw response: {}", res);
		BrandTemplateCreateResponse response = parseJsonToObject(res, BrandTemplateCreateResponse.class);
		if (response.getCode() == null || response.getCode() != BRAND_SUCCESS_CODE) {
			log.error("[SMS] Brand Template Create API FAILED: code={}, message={}, requestSummary={}",
					response.getCode(), response.getMessage(), summarizeCreateFormData(formData));
		}
		return response;
	}

	public BrandTemplateListResponse getTemplateList(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(BrandApiInitializer.getBrandTemplateListUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Brand Template List API call failed (network): {}",
						error.getMessage()))
				.block();

		log.info("[SMS] Brand Template List raw response: {}", res);
		BrandTemplateListResponse response;
		try {
			response = parseJsonToObject(res, BrandTemplateListResponse.class);
		} catch (Exception e) {
			// DTO 불일치 등으로 파싱 실패 시 raw 응답을 로그로 남겨 원인 즉시 파악 가능하도록 방어.
			log.error("[SMS] Brand Template List JSON parse FAILED. raw={}", res, e);
			throw new HandleSmsException(ExceptionCode.SMS_ALIGO_API_FAILED,
					"브랜드 템플릿 목록 응답 파싱 실패. ");
		}
		if (response.getCode() == null || response.getCode() != BRAND_SUCCESS_CODE) {
			log.error("[SMS] Brand Template List API FAILED: code={}, message={}, requestSummary={}",
					response.getCode(), response.getMessage(), summarizeAuthFormData(formData));
		}
		return response;
	}

	public BrandMessageSendResponse sendBrandMessage(LinkedMultiValueMap<String, String> formData) {
		String res = webClient.post()
				.uri(BrandApiInitializer.getBrandSendUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(formData)
				.retrieve()
				.bodyToMono(String.class)
				.doOnError(error -> log.error("[SMS] Brand Message Send API call failed (network): {}",
						error.getMessage()))
				.block();

		log.info("[SMS] Brand Message Send raw response: {}", res);
		BrandMessageSendResponse response = parseJsonToObject(res, BrandMessageSendResponse.class);
		if (response.getCode() == null || response.getCode() != BRAND_SUCCESS_CODE) {
			log.error("[SMS] Brand Message Send API FAILED: code={}, message={}, requestSummary={}",
					response.getCode(), response.getMessage(), summarizeSendFormData(formData));
		}
		return response;
	}

	private String summarizeAuthFormData(LinkedMultiValueMap<String, String> formData) {
		return String.format("{senderkey=%s, page=%s, pageSize=%s}",
				mask(formData.getFirst("senderkey")),
				formData.getFirst("page"),
				formData.getFirst("pageSize"));
	}

	private String summarizeCreateFormData(LinkedMultiValueMap<String, String> formData) {
		return String.format("{senderkey=%s, template_type=%s, template_name=%s}",
				mask(formData.getFirst("senderkey")),
				formData.getFirst("template_type"),
				formData.getFirst("template_name"));
	}

	private String summarizeSendFormData(LinkedMultiValueMap<String, String> formData) {
		return String.format(
				"{senderkey=%s, template_code=%s, sender=%s, kakao_target=%s, receiver_1=%s, advert_yn=%s}",
				mask(formData.getFirst("senderkey")),
				formData.getFirst("template_code"),
				formData.getFirst("sender"),
				formData.getFirst("kakao_target"),
				mask(formData.getFirst("receiver_1")),
				formData.getFirst("advert_yn"));
	}

	private String mask(String value) {
		if (value == null || value.length() <= 4) {
			return value == null ? "null" : "*".repeat(value.length());
		}
		return value.substring(0, 4) + "*".repeat(Math.max(0, value.length() - 4));
	}
}
