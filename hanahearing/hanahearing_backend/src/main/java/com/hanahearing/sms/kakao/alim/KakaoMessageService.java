package com.hanahearing.sms.kakao.alim;

import static com.hanahearing.common.utils.ParsingUtils.toJsonString;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.SmsFranchiseBrandTemplate;
import com.hanahearing.domain.SmsFranchiseKakaoTemplate;
import com.hanahearing.domain.enums.SmsTemplateDefault;
import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.kakao.KakaoApiInitializer;
import com.hanahearing.sms.kakao.common.KakaoPlaceholderResolver;
import com.hanahearing.sms.kakao.alim.dto.request.SendKakaoMessageRequest;
import com.hanahearing.sms.kakao.alim.dto.request.UpdateKakaoTemplateSendYnRequest;
import com.hanahearing.sms.kakao.alim.dto.request.UpsertKakaoTemplateMatchRequest;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoMessageSendResponse;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoTemplateListResponse;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoTemplateListResponse.KakaoTemplateButton;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoTemplateListResponse.KakaoTemplateItem;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoTemplateMatchResponse;
import com.hanahearing.sms.kakao.alim.mapper.KakaoMessageMapper;
import com.hanahearing.sms.kakao.brand.mapper.BrandMessageMapper;
import com.hanahearing.sms.senderNumbers.mapper.SmsSenderNumbersMapper;
import java.util.Arrays;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.LinkedMultiValueMap;

@Service
@RequiredArgsConstructor
@Slf4j
public class KakaoMessageService {

	private static final Pattern PLACEHOLDER_PATTERN = Pattern.compile("#\\{([^}]+)}");

	/** 매칭 조회(UI)에서 제외할 smsType. B(생일)는 브랜드 메시지 매칭으로 별도 표시, C2/W2/D2는 pair 동기화로 C/W/D가 함께 관리되므로 중복 표시 방지. */
	private static final Set<String> EXCLUDED_SMS_TYPES_IN_MATCH_LIST = Set.of("C2", "W2", "D2");

	/** 매칭 저장 시 pair 로 함께 동기화할 smsType 매핑 (C → C2, W → W2, D → D2). */
	private static final Map<String, String> SMS_TYPE_PAIR = Map.of(
			"C", "C2",
			"W", "W2",
			"D", "D2");

	private final KakaoApiManager kakaoApiManager;
	private final KakaoMessageMapper kakaoMessageMapper;
	private final BrandMessageMapper brandMessageMapper;
	private final FranchiseMapper franchiseMapper;
	private final SmsSenderNumbersMapper smsSenderNumbersMapper;
	private final CustomerService customerService;

	@Transactional
	public KakaoMessageSendResponse sendMessage(SendKakaoMessageRequest req) {
		// 0. 인증용 franchise (yml 고정값) — 실질 카카오 전송 franchise
		Long senderFranchiseId = KakaoApiInitializer.getSenderFranchiseId();

		FranchiseAligoInfo info = franchiseMapper.getFranchiseAligoInfo(senderFranchiseId);
		String senderNumber = smsSenderNumbersMapper.getDefaultNumberByFranchise(senderFranchiseId);
		if (senderNumber == null || senderNumber.isBlank()) {
			log.error("[SMS] no default sender number franchiseId={}", senderFranchiseId);
			throw new HandleSmsException(ExceptionCode.SMS_ALIGO_API_FAILED,
					"발신번호(기본)가 등록되지 않았습니다. ");
		}

		// 1. 메시지 내용용 franchise (sendFranchiseId), customer
		Franchise sendFranchise = franchiseMapper.getFranchiseDetail(
				Math.toIntExact(req.getSendFranchiseId()));

		CustomerRes customerRes = customerService.getCustomerDetail(req.getCustomerId());
		Customer customer = customerRes.getCustomerInfo();
		CustomerPhoneNumber defaultPhoneNumber =
				customerRes.getCustomerPhoneNumberList().stream().filter(CustomerPhoneNumber::getDefaultFlag).findAny().orElse(null);
		if (defaultPhoneNumber == null || defaultPhoneNumber.getNumber() == null || defaultPhoneNumber.getNumber().isBlank()) {
			log.error("[SMS] no default phone number for customerId={}", req.getCustomerId());
			throw new HandleSmsException(ExceptionCode.SMS_NO_PHONE_NUMBER);
		}

		// 2. (sendFranchiseId, smsType)으로 매칭된 templateCode 조회
		SmsFranchiseKakaoTemplate match = kakaoMessageMapper.getMatch(
				req.getSendFranchiseId(), req.getSmsType());
		if (match == null || match.getTemplateCode() == null) {
			throw new HandleSmsException(ExceptionCode.KAKAO_TEMPLATE_CODE_NOT_MATCHED);
		}

		// 3. Aligo template list API 호출 → templateCode로 템플릿 추출
		KakaoTemplateItem template = getTemplateItem(info, match.getTemplateCode());

		// 4. placeholder 구성: 템플릿 #{...} 키 기반 동적 매핑.
		//    base semantic(customer/franchise/senderNumber 자동 5개) + caller 전달 event-specific 값을 병합 후 역추적.
		Map<String, String> semanticValues = KakaoPlaceholderResolver.buildBaseSemanticValues(
				customerRes, sendFranchise, senderNumber);
		if (req.getAdditionalPlaceholders() != null) {
			semanticValues.putAll(req.getAdditionalPlaceholders());
		}
		Set<String> templateKeys = new HashSet<>();
		extractPlaceholderKeys(template.getTempltContent(), templateKeys);
		extractPlaceholderKeys(template.getTempltTitle(), templateKeys);
		Map<String, String> placeholders = KakaoPlaceholderResolver.resolveByTemplateKeys(
				templateKeys, semanticValues);

		// 5. subject/message 치환 (subject는 templtName, message는 templtContent)
		String resolvedSubject = substitutePlaceholders(template.getTempltTitle(), placeholders);
		String resolvedMessage = substitutePlaceholders(template.getTempltContent(), placeholders);

		// 6. formData 빌드
		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("senderkey", info.getKakaoKey());
		formData.add("tpl_code", match.getTemplateCode());
		formData.add("sender", senderNumber);
		formData.add("receiver_1", defaultPhoneNumber.getNumber());
		formData.add("recvname_1", customer.getName());
		formData.add("subject_1", resolvedSubject);
		formData.add("emtitle_1", resolvedSubject);
		formData.add("message_1", resolvedMessage);

		// 7. 버튼 JSON (Aligo buttons[] → 전송 포맷 변환)
		if (template.getButtons() != null && !template.getButtons().isEmpty()) {
			formData.add("button_1", buildButtonJson(template.getButtons()));
		}

		// 8. 예약 발송 (Aligo 스펙: senddate 단일 필드, yyyyMMddHHmmss 14자리.
		//    null/blank면 즉시 발송.)
		if (req.getSenddate() != null && !req.getSenddate().isBlank()) {
			formData.add("senddate", req.getSenddate());
		}

		// 9. 테스트 모드
		formData.add("testMode", "N");

		// 9. 전송
		KakaoMessageSendResponse response = kakaoApiManager.sendKakaoMessage(formData);
		log.info("Kakao Message send result: code={}, message={}", response.getCode(),
				response.getMessage());
		return response;
	}

	public KakaoTemplateListResponse getTemplateList() {
		Long senderFranchiseId = KakaoApiInitializer.getSenderFranchiseId();
		FranchiseAligoInfo info = franchiseMapper.getFranchiseAligoInfo(senderFranchiseId);

		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("senderkey", info.getKakaoKey());

		KakaoTemplateListResponse response = kakaoApiManager.getTemplateList(formData);
		log.info("Kakao Template List result: code={}, message={}, count={}", response.getCode(),
				response.getMessage(),
				response.getList() == null ? 0 : response.getList().size());
		return response;
	}

	@Transactional(readOnly = true)
	public List<KakaoTemplateMatchResponse> getMatchList(Long franchiseId) {
		Map<String, SmsFranchiseKakaoTemplate> matchMap = kakaoMessageMapper.getMatchListByFranchise(franchiseId)
				.stream()
				.collect(Collectors.toMap(
						SmsFranchiseKakaoTemplate::getSmsType,
						t -> t,
						(a, b) -> b));

		// B(생일)는 브랜드 메시지 매칭 테이블에서 별도 조회
		SmsFranchiseBrandTemplate brandMatch = brandMessageMapper.getMatch(franchiseId, "B");

		return Arrays.stream(SmsTemplateDefault.values())
				.filter(t -> !EXCLUDED_SMS_TYPES_IN_MATCH_LIST.contains(t.getSmsType()))
				.map(t -> {
					// B(생일) — 브랜드 메시지 매칭 사용. kakaoSendYn 필드에 brandSendYn 값을 담아 프론트 호환성 유지
					if ("B".equals(t.getSmsType())) {
						String brandTemplateCode = brandMatch == null ? null : brandMatch.getTemplateCode();
						String brandSendYn = (brandMatch == null || brandTemplateCode == null)
								? null : brandMatch.getBrandSendYn();
						return KakaoTemplateMatchResponse.builder()
								.franchiseId(franchiseId)
								.smsType(t.getSmsType())
								.smsTypeDescription(t.getDefaultTitle())
								.templateCode(brandTemplateCode)
								.kakaoSendYn(brandSendYn)
								.build();
					}
					SmsFranchiseKakaoTemplate matched = matchMap.get(t.getSmsType());
					String templateCode = matched == null ? null : matched.getTemplateCode();
					// templateCode 가 없으면 kakaoSendYn 도 null (프론트에서 토글 disable 힌트)
					String kakaoSendYn = (matched == null || templateCode == null) ? null : matched.getKakaoSendYn();
					return KakaoTemplateMatchResponse.builder()
							.franchiseId(franchiseId)
							.smsType(t.getSmsType())
							.smsTypeDescription(t.getDefaultTitle())
							.templateCode(templateCode)
							.kakaoSendYn(kakaoSendYn)
							.build();
				})
				.toList();
	}

	@Transactional
	public void upsertMatch(UpsertKakaoTemplateMatchRequest req) {
		// B(생일)는 브랜드 메시지 매칭 테이블로 분기. pair 동기화 없음 (단일 타입)
		if ("B".equals(req.getSmsType())) {
			upsertBrandMatch(req);
			return;
		}

		upsertSingleMatch(req);

		// C↔C2, W↔W2 pair 동기화: UI에서는 C/W만 편집하지만 백엔드가 같은 templateCode로 두 row 모두 유지.
		String paired = SMS_TYPE_PAIR.get(req.getSmsType());
		if (paired != null) {
			upsertSingleMatch(req.toBuilder().smsType(paired).build());
		}
	}

	/** B(생일) 브랜드 메시지 매칭 upsert. templateCode null/blank → delete 분기. */
	private void upsertBrandMatch(UpsertKakaoTemplateMatchRequest req) {
		if (req.getTemplateCode() == null || req.getTemplateCode().isBlank()) {
			brandMessageMapper.deleteMatch(req.getFranchiseId(), req.getSmsType());
			return;
		}

		SmsFranchiseBrandTemplate existing = brandMessageMapper.getMatch(
				req.getFranchiseId(), req.getSmsType());
		if (existing == null) {
			brandMessageMapper.insertMatch(SmsFranchiseBrandTemplate.builder()
					.franchiseId(req.getFranchiseId())
					.smsType(req.getSmsType())
					.templateCode(req.getTemplateCode())
					.brandSendYn("Y")  // 첫 매칭 = 활성화
					.build());
		} else {
			brandMessageMapper.updateMatch(SmsFranchiseBrandTemplate.builder()
					.franchiseId(req.getFranchiseId())
					.smsType(req.getSmsType())
					.templateCode(req.getTemplateCode())
					.build());
		}
	}

	private void upsertSingleMatch(UpsertKakaoTemplateMatchRequest req) {
		if (req.getTemplateCode() == null || req.getTemplateCode().isBlank()) {
			kakaoMessageMapper.deleteMatch(req.getFranchiseId(), req.getSmsType());
			return;
		}

		SmsFranchiseKakaoTemplate existing = kakaoMessageMapper.getMatch(
				req.getFranchiseId(), req.getSmsType());
		if (existing == null) {
			kakaoMessageMapper.insertMatch(req.toEntity());
		} else {
			kakaoMessageMapper.updateMatch(req.toEntity());
		}
	}

	/**
	 * 카카오톡 발송 여부만 단건 업데이트. template_code 는 유지.
	 * 매칭된 템플릿이 없는 smsType 은 토글할 수 없다 (KAKAO_TEMPLATE_CODE_NOT_MATCHED).
	 * pair (C↔C2, W↔W2) 도 함께 동기화 — C 발송 여부 변경 시 C2 도 동일하게.
	 */
	@Transactional
	public void updateKakaoSendYn(UpdateKakaoTemplateSendYnRequest req) {
		// B(생일)는 브랜드 메시지 매칭 테이블의 brand_send_yn 업데이트. pair 동기화 없음
		if ("B".equals(req.getSmsType())) {
			SmsFranchiseBrandTemplate brandExisting = brandMessageMapper.getMatch(
					req.getFranchiseId(), req.getSmsType());
			if (brandExisting == null || brandExisting.getTemplateCode() == null) {
				throw new HandleSmsException(ExceptionCode.KAKAO_TEMPLATE_CODE_NOT_MATCHED);
			}
			brandMessageMapper.updateBrandSendYn(
					req.getFranchiseId(), req.getSmsType(), req.getKakaoSendYn());
			return;
		}

		SmsFranchiseKakaoTemplate existing = kakaoMessageMapper.getMatch(
				req.getFranchiseId(), req.getSmsType());
		if (existing == null || existing.getTemplateCode() == null) {
			throw new HandleSmsException(ExceptionCode.KAKAO_TEMPLATE_CODE_NOT_MATCHED);
		}

		kakaoMessageMapper.updateKakaoSendYn(
				req.getFranchiseId(), req.getSmsType(), req.getKakaoSendYn());

		// pair 동기화: 매칭된 pair row 가 있을 때만 같이 업데이트
		String paired = SMS_TYPE_PAIR.get(req.getSmsType());
		if (paired != null) {
			SmsFranchiseKakaoTemplate pairedExisting = kakaoMessageMapper.getMatch(
					req.getFranchiseId(), paired);
			if (pairedExisting != null && pairedExisting.getTemplateCode() != null) {
				kakaoMessageMapper.updateKakaoSendYn(
						req.getFranchiseId(), paired, req.getKakaoSendYn());
			}
		}
	}

	private KakaoTemplateItem getTemplateItem(FranchiseAligoInfo info, String templateCode) {
		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("senderkey", info.getKakaoKey());
		formData.add("tpl_code", templateCode);

		KakaoTemplateListResponse response = kakaoApiManager.getTemplateList(formData);
		if (response.getList() == null || response.getList().isEmpty()) {
			throw new HandleSmsException(ExceptionCode.KAKAO_MESSAGE_TEMPLATE_NOT_FOUND);
		}
		return response.getList().get(0);
	}

	private void extractPlaceholderKeys(String text, Set<String> keys) {
		if (text == null) {
			return;
		}
		Matcher m = PLACEHOLDER_PATTERN.matcher(text);
		while (m.find()) {
			keys.add(m.group(1).trim());
		}
	}

	private String buildButtonJson(List<KakaoTemplateButton> buttons) {
		List<Map<String, Object>> converted = buttons.stream()
				.map(b -> {
					Map<String, Object> m = new LinkedHashMap<>();
					m.put("name", b.getName());
					m.put("linkType", b.getLinkType());
					// linkTypeName은 알리고 전송 JSON에서 필수 (DS/WL/AL/BK/MD/AC 중 1개 한글명)
					if (b.getLinkTypeName() != null && !b.getLinkTypeName().isBlank()) {
						m.put("linkTypeName", b.getLinkTypeName());
					}
					// URL/scheme 필드는 linkType 종류에 따라 존재 (DS/BK/MD/AC는 미포함).
					// 빈 문자열까지 보내면 템플릿 검증에서 불일치로 실패하므로 non-blank만 직렬화.
					putIfNotBlank(m, "linkMo", b.getLinkMo());
					putIfNotBlank(m, "linkPc", b.getLinkPc());
					putIfNotBlank(m, "linkIos", b.getLinkIos());
					putIfNotBlank(m, "linkAnd", b.getLinkAnd());
					return m;
				})
				.toList();
		return toJsonString(Map.of("button", converted));
	}

	private void putIfNotBlank(Map<String, Object> m, String key, String value) {
		if (value != null && !value.isBlank()) {
			m.put(key, value);
		}
	}

	private String substitutePlaceholders(String text, Map<String, String> variables) {
		if (text == null || variables == null || variables.isEmpty()) {
			return text;
		}

		Matcher matcher = PLACEHOLDER_PATTERN.matcher(text);
		StringBuffer sb = new StringBuffer();

		while (matcher.find()) {
			String key = matcher.group(1);
			String value = variables.getOrDefault(key, matcher.group(0));
			matcher.appendReplacement(sb, Matcher.quoteReplacement(value));
		}
		matcher.appendTail(sb);

		return sb.toString();
	}
}
