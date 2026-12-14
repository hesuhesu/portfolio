package com.hanahearing.sms.kakao.common;

import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.domain.Franchise;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import lombok.extern.slf4j.Slf4j;

/**
 * 카카오 알림톡/브랜드 메시지 공통 placeholder 치환 유틸리티.
 * <p>
 * 양쪽 서비스가 공유하는 3가지 책임:
 * <ol>
 *   <li>{@link #PLACEHOLDER_ALIAS_MAP} — 템플릿 #{...} 한국어 키 ↔ 내부 semantic key 매핑 (단일 소스)</li>
 *   <li>{@link #buildBaseSemanticValues} — customer/franchise/senderNumber에서 자동 추출 가능한 5개 semantic value 생성</li>
 *   <li>{@link #resolveByTemplateKeys} — 템플릿이 요구한 키들을 semanticValues에 역추적 (미매칭은 빈 문자열 + WARN)</li>
 * </ol>
 * 치환 재료 소스(알림톡: 템플릿 본문 #{...} 파싱 / 브랜드: Aligo send_variable[] 메타데이터)는 각 서비스에서 추출해
 * {@link #resolveByTemplateKeys}에 전달하는 구조 — 역추적 로직은 공통, 키 추출은 서비스별 유지.
 */
@Slf4j
public final class KakaoPlaceholderResolver {

	private KakaoPlaceholderResolver() {
	}

	/**
	 * 템플릿 #{...} 키 → 내부 semantic key 매핑 (한국어 alias).
	 * 템플릿 작성자가 어떤 한국어 명칭을 쓰든 자동 매핑. 템플릿 수정 시마다 백엔드 변경 불필요.
	 * 신규 placeholder 추가 시 이 맵에 alias만 추가하면 됨.
	 */
	public static final Map<String, List<String>> PLACEHOLDER_ALIAS_MAP = Map.of(
			"customerName", List.of("고객명", "고객님", "고객이름", "수신자명", "수신자", "이름"),
			"franchiseName", List.of("센터명", "지점명", "센터이름", "지사명"),
			"phoneNumber", List.of("발신번호", "발신전화번호"),
			"centerPhoneNumber", List.of("센터번호", "센터 전화번호", "센터전화번호", "지점번호", "지점 전화번호", "센터연락처"),
			"centerAddress", List.of("센터주소", "센터 주소", "지점주소", "지점 주소", "주소"),
			"reserveDateTime", List.of("예정일시", "예약일시", "방문일시", "예약시간", "방문시간", "방문일자", "예약일자", "일시"),
			"reservationPurpose", List.of("예약목적", "상담목적", "방문목적", "목적"),
			"serialNumber", List.of("시리얼번호", "시리얼 넘버", "시리얼넘버", "제품번호", "보청기시리얼", "시리얼"),
			"tcardExpiryDate", List.of("T카드 종료일", "T카드종료일", "체험카드종료일", "체험 종료일", "체험종료일", "종료일"));

	/**
	 * customer/franchise/senderNumber에서 자동 추출 가능한 5개 semantic value 생성.
	 * <ul>
	 *   <li>customerName — customer.getCustomerInfo().getName()</li>
	 *   <li>franchiseName — franchise.getCenterName()</li>
	 *   <li>phoneNumber — senderNumber (null/blank면 미포함)</li>
	 *   <li>centerPhoneNumber — franchise.getFranchiseTel() 마지막 파트 formatPhoneNumber 적용</li>
	 *   <li>centerAddress — address1 + address2 (빈값 "-")</li>
	 * </ul>
	 * 이벤트-specific 값(reserveDateTime, reservationPurpose, serialNumber, tcardExpiryDate)은
	 * caller가 additional 맵으로 전달.
	 *
	 * @param senderNumber 발신번호. null/blank면 phoneNumber semantic을 미포함 (브랜드 B 자동발송처럼 발신번호를 안 쓰는 케이스)
	 */
	public static Map<String, String> buildBaseSemanticValues(
			CustomerRes customer, Franchise franchise, String senderNumber) {
		Map<String, String> values = new HashMap<>();

		if (customer != null && customer.getCustomerInfo() != null) {
			String name = customer.getCustomerInfo().getName();
			values.put("customerName", name != null ? name : "");
		}
		if (franchise != null) {
			String centerName = franchise.getCenterName();
			values.put("franchiseName", centerName != null ? centerName : "");
			values.put("centerPhoneNumber", extractCenterPhoneNumber(franchise));
			values.put("centerAddress", extractCenterAddress(franchise));
		}
		if (senderNumber != null && !senderNumber.isBlank()) {
			values.put("phoneNumber", senderNumber);
		}
		return values;
	}

	/**
	 * 템플릿이 요구한 키들(#{...}에서 추출한 한글 키 또는 send_variable[] 키)을 semanticValues에 역추적.
	 * 매칭 우선순위:
	 * <ol>
	 *   <li>직접 매칭 — caller가 semanticKey와 동일한 이름으로 전달한 경우 (영어 semantic key를 템플릿이 그대로 쓴 드문 케이스)</li>
	 *   <li>alias 매핑 — PLACEHOLDER_ALIAS_MAP에서 semantic key 역추적</li>
	 *   <li>미매칭 — 빈 문자열 + WARN 로그 (남겨두면 알리고 템플릿 불일치 실패)</li>
	 * </ol>
	 *
	 * @param templateKeys 템플릿에서 추출한 placeholder 키들 (예: "고객명", "센터주소")
	 * @param semanticValues buildBaseSemanticValues 결과 + caller가 추가 전달한 event-specific 값들
	 * @return Map&lt;templateKey, value&gt; — 최종 템플릿 치환용
	 */
	public static Map<String, String> resolveByTemplateKeys(
			Collection<String> templateKeys, Map<String, String> semanticValues) {
		Map<String, String> result = new HashMap<>();
		if (templateKeys == null || templateKeys.isEmpty()) {
			return result;
		}
		// 역추적 중복 연산 방지: alias → semantic key lookup 맵을 1회 빌드
		Map<String, String> aliasToSemantic = buildAliasLookup();

		for (String templateKey : templateKeys) {
			if (templateKey == null || templateKey.isBlank()) {
				continue;
			}
			// 1. 직접 매칭
			if (semanticValues.containsKey(templateKey)) {
				result.put(templateKey, semanticValues.get(templateKey));
				continue;
			}
			// 2. alias 매핑
			String semanticKey = aliasToSemantic.get(templateKey);
			if (semanticKey != null && semanticValues.containsKey(semanticKey)) {
				result.put(templateKey, semanticValues.get(semanticKey));
			} else {
				log.warn("[Kakao] Unmatched template placeholder: #{{}} - replaced with empty string",
						templateKey);
				result.put(templateKey, "");
			}
		}
		return result;
	}

	/** alias → semanticKey 역추적 lookup 맵. 모든 한국어 alias를 펼쳐서 1-depth map으로 구성. */
	private static Map<String, String> buildAliasLookup() {
		Map<String, String> lookup = new HashMap<>();
		for (Map.Entry<String, List<String>> entry : PLACEHOLDER_ALIAS_MAP.entrySet()) {
			for (String alias : entry.getValue()) {
				lookup.put(alias, entry.getKey());
			}
		}
		return lookup;
	}

	private static String extractCenterPhoneNumber(Franchise franchise) {
		String tel = franchise.getFranchiseTel();
		if (Objects.isNull(tel) || tel.isEmpty()) {
			return "";
		}
		String[] parts = tel.split("\\|");
		return formatPhoneNumber(parts[parts.length - 1]);
	}

	private static String extractCenterAddress(Franchise franchise) {
		String addr1 = franchise.getAddress1();
		String addr2 = franchise.getAddress2();
		if (Objects.isNull(addr1) || addr1.isEmpty()) {
			return "-";
		}
		return (Objects.nonNull(addr2) && !addr2.isEmpty()) ? addr1 + " " + addr2 : addr1;
	}
}
