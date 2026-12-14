package com.hanahearing.customer.service.kaphab;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerPhoneNumber;
import java.text.SimpleDateFormat;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.extern.slf4j.Slf4j;

/**
 * 초기상담 문진(early_consult_questionnaire.jrxml) JSON 병합·필수 검증·Jasper 파라미터 맵 생성.
 * JRXML 파라미터 이름과 동일한 키를 사용한다.
 */
@Slf4j
public final class CustomerKAphabBenefitProfileEarlyConsultSupport {

	private static final ObjectMapper OM = new ObjectMapper();

	private static final Set<String> MOT_KEYS =
			Set.of(
					"MOT_NAVER",
					"MOT_DAUM",
					"MOT_FRIEND",
					"MOT_YOUTUBE",
					"MOT_SIGN",
					"MOT_GOOGLE",
					"MOT_ETC");

	private CustomerKAphabBenefitProfileEarlyConsultSupport() {}

	public static Map<String, Object> parseJsonToMap(String json) {
		if (json == null || json.isBlank() || "{}".equals(json.trim())) {
			return new LinkedHashMap<>();
		}
		try {
			return OM.readValue(json, new TypeReference<>() {});
		} catch (Exception e) {
			log.warn("early_consult_json 파싱 실패, 빈 맵으로 대체", e);
			return new LinkedHashMap<>();
		}
	}

	public static String mapToJson(Map<String, Object> map) {
		try {
			return OM.writeValueAsString(map == null ? Map.of() : map);
		} catch (Exception e) {
			throw new IllegalStateException("early_consult_json 직렬화 실패", e);
		}
	}

	/** 고객 마스터·연락처로 기본 필드 채움 후 요청 맵으로 덮어쓴다 */
	public static Map<String, Object> mergeEarlyConsult(
			Customer customer,
			List<CustomerPhoneNumber> phones,
			String existingJson,
			Map<String, Object> fromRequest) {
		Map<String, Object> base = parseJsonToMap(existingJson);
		Map<String, Object> out = new LinkedHashMap<>(base);
		if (customer != null) {
			putIfAbsentStr(out, "NAME", customer.getName());
			if (customer.getBirth() != null) {
				putIfAbsentStr(
						out,
						"BIRTH",
						new SimpleDateFormat("yyyy년 MM월 dd일", Locale.KOREA).format(customer.getBirth()));
			}
		}
		String primary = pickPrimaryPhone(phones);
		if (primary != null && !primary.isBlank()) {
			putIfAbsentStr(out, "PHONE", primary);
		}
		if (fromRequest != null) {
			for (var e : fromRequest.entrySet()) {
				if (e.getKey() == null || e.getValue() == null) {
					continue;
				}
				out.put(e.getKey().trim(), e.getValue());
			}
		}
		return out;
	}

	private static void putIfAbsentStr(Map<String, Object> out, String key, String v) {
		if (v == null || v.isBlank()) {
			return;
		}
		Object cur = out.get(key);
		if (cur == null || (cur instanceof String s && s.isBlank())) {
			out.put(key, v);
		}
	}

	private static String pickPrimaryPhone(List<CustomerPhoneNumber> phones) {
		if (phones == null || phones.isEmpty()) {
			return null;
		}
		return phones.stream()
				.filter(Objects::nonNull)
				.filter(p -> Boolean.TRUE.equals(p.getDefaultFlag()))
				.map(CustomerPhoneNumber::getNumber)
				.filter(n -> n != null && !n.isBlank())
				.findFirst()
				.orElseGet(
						() ->
								phones.stream()
										.filter(Objects::nonNull)
										.map(CustomerPhoneNumber::getNumber)
										.filter(n -> n != null && !n.isBlank())
										.findFirst()
										.orElse(null));
	}

	/** 스텝2 자동체크·early_consult_complete 컬럼용 */
	public static boolean isEarlyConsultComplete(Map<String, Object> m) {
		if (m == null || m.isEmpty()) {
			return false;
		}
		boolean anyMotivation =
				MOT_KEYS.stream()
								.anyMatch(
										k -> {
											Object v = m.get(k);
											return v != null && "Y".equalsIgnoreCase(v.toString().trim());
										})
						|| (m.get("MOT_ETC") != null
								&& "Y".equalsIgnoreCase(m.get("MOT_ETC").toString().trim())
								&& nonBlank(m.get("MOT_ETC_TEXT")));
		if (!anyMotivation) {
			return false;
		}
		if (!yn(m.get("DISABILITY_REG")) || !yn(m.get("HA_EXPERIENCE")) || !yn(m.get("TINNITUS"))) {
			return false;
		}
		if (!inSet(
				m.get("Q1_ONSET"), Set.of("6M", "2Y", "OVER2Y", "UNKNOWN"))) {
			return false;
		}
		if (!inSet(m.get("Q2_SIDE"), Set.of("R", "L", "BOTH"))) {
			return false;
		}
		if (!inSet(m.get("Q3_TREATMENT"), Set.of("Y", "N"))) {
			return false;
		}
		if (!inSet(m.get("Q4_PRIORITY"), Set.of("R", "L", "BOTH", "CONSULT"))) {
			return false;
		}
		if (!inSet(m.get("Q5_PRICE"), Set.of("ECO", "STD", "PREM", "LUX"))) {
			return false;
		}
		return inSet(m.get("Q6_APP"), Set.of("SELF", "GUARDIAN", "HELP"));
	}

	private static boolean yn(Object v) {
		return v != null && ("Y".equalsIgnoreCase(v.toString().trim()) || "N".equalsIgnoreCase(v.toString().trim()));
	}

	private static boolean nonBlank(Object v) {
		return v != null && !v.toString().isBlank();
	}

	private static boolean inSet(Object v, Set<String> allowed) {
		if (v == null) {
			return false;
		}
		return allowed.contains(v.toString().trim());
	}

	/** JasperReports 파라미터: 값은 String으로 통일 */
	public static Map<String, Object> toJasperStringParams(Map<String, Object> merged) {
		Map<String, Object> jr = new HashMap<>();
		if (merged == null) {
			return jr;
		}
		for (var e : merged.entrySet()) {
			if (e.getValue() == null) {
				jr.put(e.getKey(), "");
			} else {
				jr.put(e.getKey(), e.getValue().toString());
			}
		}
		// JRXML에 정의된 모든 파라미터에 null-safe 기본값
		String[] keys = {
			"NAME",
			"BIRTH",
			"PHONE",
			"GUARDIAN_PHONE",
			"GUARDIAN_RELATION",
			"MOT_NAVER",
			"MOT_DAUM",
			"MOT_FRIEND",
			"MOT_YOUTUBE",
			"MOT_SIGN",
			"MOT_GOOGLE",
			"MOT_ETC",
			"MOT_ETC_TEXT",
			"DISABILITY_REG",
			"HA_EXPERIENCE",
			"TINNITUS",
			"Q1_ONSET",
			"Q2_SIDE",
			"Q3_TREATMENT",
			"Q4_PRIORITY",
			"Q5_PRICE",
			"Q6_APP"
		};
		for (String k : keys) {
			jr.putIfAbsent(k, "");
		}
		return jr;
	}

	/** GET 응답용: 중첩 맵을 JSON 호환 flat 맵으로 */
	public static Map<String, Object> sanitizeForApi(Map<String, Object> merged) {
		if (merged == null) {
			return Map.of();
		}
		return merged.entrySet().stream()
				.filter(e -> e.getKey() != null)
				.collect(
						Collectors.toMap(
								Map.Entry::getKey,
								e -> e.getValue() == null ? "" : e.getValue(),
								(a, b) -> b,
								LinkedHashMap::new));
	}
}
