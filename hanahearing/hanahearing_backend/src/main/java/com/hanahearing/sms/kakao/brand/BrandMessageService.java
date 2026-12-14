package com.hanahearing.sms.kakao.brand;

import static com.hanahearing.common.utils.ParsingUtils.toJsonString;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.kakao.KakaoApiInitializer;
import com.hanahearing.sms.kakao.common.KakaoPlaceholderResolver;
import com.hanahearing.sms.kakao.brand.dto.request.CreateBrandTemplateRequest;
import com.hanahearing.sms.kakao.brand.dto.request.SendBrandMessageRequest;
import com.hanahearing.sms.kakao.brand.dto.response.BrandMessageSendResponse;
import com.hanahearing.sms.kakao.brand.dto.response.BrandTemplateCreateResponse;
import com.hanahearing.sms.kakao.brand.dto.response.BrandTemplateListResponse;
import com.hanahearing.sms.kakao.brand.dto.response.BrandTemplateListResponse.BrandTemplateListItem;
import com.hanahearing.sms.senderNumbers.mapper.SmsSenderNumbersMapper;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.LinkedMultiValueMap;

@Service
@RequiredArgsConstructor
@Slf4j
public class BrandMessageService {

	private static final String DEFAULT_ADULT = "N";
	private static final String DEFAULT_ADVERT_YN = "Y";
	private static final String DEFAULT_FAILOVER_YN = "N";

	private final BrandApiManager brandApiManager;
	private final FranchiseMapper franchiseMapper;
	private final SmsSenderNumbersMapper smsSenderNumbersMapper;
	private final CustomerService customerService;

	@Transactional
	public BrandTemplateCreateResponse createTemplate(CreateBrandTemplateRequest req) {
		FranchiseAligoInfo info = getSenderFranchiseAligoInfo();

		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("senderkey", info.getKakaoKey());
		formData.add("template_type", req.getTemplateType());
		formData.add("template_name", req.getTemplateName());
		formData.add("adult", req.getAdult() == null || req.getAdult().isBlank() ? DEFAULT_ADULT : req.getAdult());
		formData.add("template_content", req.getTemplateContent());

		if (req.getTemplateButton() != null && !req.getTemplateButton().isEmpty()) {
			formData.add("template_button", toJsonString(req.getTemplateButton()));
		}
		if (req.getTemplateCoupon() != null) {
			formData.add("template_coupon", toJsonString(req.getTemplateCoupon()));
		}

		BrandTemplateCreateResponse response = brandApiManager.createTemplate(formData);
		log.info("Brand Template Create result: code={}, message={}, templateCode={}",
				response.getCode(), response.getMessage(),
				response.getData() == null ? null : response.getData().getTemplateCode());
		if (response.getCode() == null || response.getCode() != 1) {
			throw new HandleSmsException(ExceptionCode.BRAND_TEMPLATE_CREATE_FAILED,
					"브랜드 메시지 템플릿 생성 실패: " + response.getMessage() + " / ");
		}
		return response;
	}

	public BrandTemplateListResponse getTemplateList() {
		FranchiseAligoInfo info = getSenderFranchiseAligoInfo();

		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("senderkey", info.getKakaoKey());
		formData.add("page", "1");
		formData.add("pageSize", "200");

		BrandTemplateListResponse response = brandApiManager.getTemplateList(formData);
		log.info("Brand Template List result: code={}, message={}, count={}",
				response.getCode(), response.getMessage(),
				response.getData() == null ? 0 : response.getData().size());
		// send_variable을 항상 List<String>으로 정규화 (Aligo 응답 형태가 문자열/배열/객체로 바뀔 수 있어 방어)
		if (response.getData() != null) {
			response.getData().forEach(item -> item
					.setSendVariable(normalizeSendVariable(item.getSendVariable())));
		}
		return response;
	}

	/** send_variable 원시 타입(List/Map/문자열)을 List&lt;String&gt;으로 정규화. */
	private List<String> normalizeSendVariable(Object raw) {
		if (raw == null) {
			return List.of();
		}
		if (raw instanceof List<?> list) {
			return list.stream().map(String::valueOf).toList();
		}
		if (raw instanceof Map<?, ?> map) {
			return map.values().stream().map(String::valueOf).toList();
		}
		return List.of(String.valueOf(raw));
	}

	@Transactional
	public BrandMessageSendResponse sendMessage(SendBrandMessageRequest req) {
		FranchiseAligoInfo info = getSenderFranchiseAligoInfo();
		Long senderFranchiseId = KakaoApiInitializer.getSenderFranchiseId();

		String senderNumber = smsSenderNumbersMapper.getDefaultNumberByFranchise(senderFranchiseId);
		if (senderNumber == null || senderNumber.isBlank()) {
			log.error("[SMS] no default sender number franchiseId={}", senderFranchiseId);
			throw new HandleSmsException(ExceptionCode.SMS_ALIGO_API_FAILED,
					"발신번호(기본)가 등록되지 않았습니다. ");
		}

		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("sender", senderNumber);
		formData.add("template_code", req.getTemplateCode());
		formData.add("kakao_target", req.getKakaoTarget());
		formData.add("advert_yn",
				req.getAdvertYn() == null || req.getAdvertYn().isBlank() ? DEFAULT_ADVERT_YN : req.getAdvertYn());

		CustomerRes customer = customerService.getCustomerDetail(req.getCustomerId());
		CustomerPhoneNumber defaultPhoneNumber =
				customer.getCustomerPhoneNumberList().stream().filter(CustomerPhoneNumber::getDefaultFlag).findAny().orElse(null);
		if (defaultPhoneNumber == null || defaultPhoneNumber.getNumber() == null || defaultPhoneNumber.getNumber().isBlank()) {
			log.error("[SMS] no default phone number for customerId={}", req.getCustomerId());
			throw new HandleSmsException(ExceptionCode.SMS_NO_PHONE_NUMBER);
		}

		formData.add("receiver_1", defaultPhoneNumber.getNumber());

		Map<String, String> messageMap = req.getReceiverMessageMap();
		if (messageMap != null && !messageMap.isEmpty()) {
			formData.add("receiver_1_message", toJsonString(messageMap));
		}

		String failoverYn = req.getFailoverYn() == null || req.getFailoverYn().isBlank()
				? DEFAULT_FAILOVER_YN : req.getFailoverYn();
		formData.add("failoverYn", failoverYn);
		if ("Y".equalsIgnoreCase(failoverYn)) {
			if (req.getFailoverType() == null || req.getFailoverType().isBlank()) {
				throw new HandleSmsException(ExceptionCode.BRAND_MESSAGE_API_FAILED,
						"failoverYn=Y일 때 failoverType(SMS/LMS/MMS)은 필수입니다. ");
			}
			formData.add("failover_type", req.getFailoverType());
			if (req.getFailoverSubject() != null) {
				formData.add("failover_subject1", req.getFailoverSubject());
			}
			if (req.getFailoverContent() != null) {
				formData.add("failover_content1", req.getFailoverContent());
			}
		}

		// 예약 발송 (Aligo 스펙: senddate 단일 필드, yyyyMMddHHmmss 14자리.
		// null/blank면 즉시 발송.)
		if (req.getSenddate() != null && !req.getSenddate().isBlank()) {
			formData.add("senddate", req.getSenddate());
		}

		BrandMessageSendResponse response = brandApiManager.sendBrandMessage(formData);
		log.info("Brand Message Send result: code={}, message={}, scnt={}, fcnt={}",
				response.getCode(), response.getMessage(),
				response.getInfo() == null ? null : response.getInfo().getScnt(),
				response.getInfo() == null ? null : response.getInfo().getFcnt());
		if (response.getCode() == null || response.getCode() != 1) {
			throw new HandleSmsException(ExceptionCode.BRAND_MESSAGE_API_FAILED,
					"브랜드 메시지 전송 실패: " + response.getMessage() + " / ");
		}
		return response;
	}

	private FranchiseAligoInfo getSenderFranchiseAligoInfo() {
		Long senderFranchiseId = KakaoApiInitializer.getSenderFranchiseId();
		FranchiseAligoInfo info = franchiseMapper.getFranchiseAligoInfo(senderFranchiseId);
		if (info == null) {
			throw new HandleSmsException(ExceptionCode.NO_FRANCHISE_ALIGO_DATA);
		}
		return info;
	}

	/**
	 * 브랜드 템플릿의 send_variable 목록을 기반으로 receiver_1_message 용 치환자 맵 구성.
	 * 발송 시점에 Aligo template list API 를 호출해 templateCode 의 send_variable 을 동적 추출.
	 * 한국어 alias → customer/franchise 필드값 매핑 (KakaoPlaceholderResolver.PLACEHOLDER_ALIAS_MAP 기반 공통 체계).
	 */
	public Map<String, String> buildReceiverMessageMap(
			String templateCode, CustomerRes customer, Franchise franchise) {
		Map<String, String> result = new HashMap<>();
		if (templateCode == null || templateCode.isBlank()) {
			return result;
		}

		BrandTemplateListResponse listRes = getTemplateList();
		if (listRes == null || listRes.getData() == null) {
			log.warn("[Brand] template list empty, cannot resolve send_variables. templateCode={}",
					templateCode);
			return result;
		}

		BrandTemplateListItem item = listRes.getData().stream()
				.filter(t -> templateCode.equals(t.getTemplateCode()))
				.findFirst()
				.orElse(null);
		if (item == null) {
			log.warn("[Brand] templateCode not found in list. templateCode={}", templateCode);
			return result;
		}

		// sendVariable은 Object 타입(Aligo 응답 불일치 방어) — List<String>으로 정규화 후 사용
		List<String> sendVariables = normalizeSendVariable(item.getSendVariable());
		if (sendVariables.isEmpty()) {
			log.warn("[Brand] no send_variable for templateCode={}", templateCode);
			return result;
		}

		// send_variable "#{고객명}" → "고객명" 키 추출 (순서 유지·중복 제거)
		Set<String> keys = new LinkedHashSet<>();
		for (String rawVar : sendVariables) {
			if (rawVar != null) {
				keys.add(rawVar.replaceAll("#\\{", "").replaceAll("}", "").trim());
			}
		}

		// 공통 placeholder resolver 사용. B 템플릿은 발신번호 placeholder가 없으므로 senderNumber 미전달.
		Map<String, String> semanticValues = KakaoPlaceholderResolver.buildBaseSemanticValues(
				customer, franchise, null);
		return KakaoPlaceholderResolver.resolveByTemplateKeys(keys, semanticValues);
	}
}
