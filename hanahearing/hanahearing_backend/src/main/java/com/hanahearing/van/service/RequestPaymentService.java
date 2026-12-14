package com.hanahearing.van.service;

import com.hanahearing.van.dto.model.InsertSalesPurchaseHistoryData;
import com.hanahearing.van.mapper.RequestPaymentMapper;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
@Slf4j
public class RequestPaymentService {

	private final RequestPaymentMapper requestPaymentMapper;

	/**
	 * content 접미사 추출 정규식.
	 * customerName 이후의 부분에 적용:
	 *   Group 1: 기존 품목명 (버림)
	 *   Group 2: "외 N개" (선택적)
	 *   Group 3: 보존할 접미사 (" 판매", " 체험 선수금", " 취소(...)" 포함)
	 */
	private static final Pattern CONTENT_SUFFIX_PATTERN = Pattern.compile(
			"(.*?)( 외 \\d+개)?( (?:판매|체험 (?:선수금|상품 판매 \\d+차))( 취소\\([^)]+ 건\\))?)$"
	);

	@Transactional
	public Long insertSalesPurchaseHistory(InsertSalesPurchaseHistoryData req) {
		return requestPaymentMapper.insertSalesPurchaseHistory(req);
	}

	@Transactional
	public Long deleteSaleHistory(Long salesPurchaseHistoryId, Integer type,
			Boolean isCancelSkipVan, Integer userId) {
		requestPaymentMapper.deleteSaleHistory(salesPurchaseHistoryId, isCancelSkipVan);
		requestPaymentMapper.insertCancelSaleHistory(salesPurchaseHistoryId, type, isCancelSkipVan,
				userId);

		return 1L;
	}

	/**
	 * 품목 변경 시 sales_purchase_history content의 상품명부분을 갱신한다.
	 * 결제타입(판매, 체험 선수금, 체험 상품 판매 N차) 및 취소 접미사는 기존 그대로 보존.
	 *
	 * @param refTableName "sale" 또는 "experience"
	 * @param refTablePk   sale_id 또는 experience_id
	 * @param customerName 고객명
	 * @param productNames 변경된 품목명 목록
	 */
	@Transactional
	public void updateHistoryContentOnItemChange(String refTableName, Long refTablePk,
			String customerName, List<String> productNames) {
		if (productNames == null || productNames.isEmpty()) {
			return;
		}

		List<Map<String, Object>> historyRecords = requestPaymentMapper.findHistoryByRef(
				refTableName, refTablePk);
		if (historyRecords == null || historyRecords.isEmpty()) {
			return;
		}

		String newPrefix = buildContentPrefix(customerName, productNames);

		for (Map<String, Object> record : historyRecords) {
			Long historyId = ((Number) record.get("sales_purchase_history_id")).longValue();
			String oldContent = (String) record.get("content");

			String newContent = rebuildContent(oldContent, customerName, newPrefix);
			if (newContent == null || newContent.equals(oldContent)) {
				continue;
			}

			requestPaymentMapper.updateHistoryContent(historyId, newContent);
		}
	}

	private String buildContentPrefix(String customerName, List<String> productNames) {
		String firstProductName = productNames.get(0);
		if (productNames.size() > 1) {
			return customerName + " " + firstProductName + " 외 "
					+ (productNames.size() - 1) + "개";
		}
		return customerName + " " + firstProductName;
	}

	/**
	 * 기존 content에서 접미사를 추출하여 신규 접두사와 결합.
	 * 정규식 불일치 시 null 반환 (해당 내역은 skip).
	 */
	private String rebuildContent(String oldContent, String customerName, String newPrefix) {
		if (oldContent == null || !oldContent.startsWith(customerName)) {
			log.warn("매출입 내역 content가 고객명으로 시작하지 않음: {}", oldContent);
			return null;
		}

		String afterCustomer = oldContent.substring(customerName.length());
		Matcher matcher = CONTENT_SUFFIX_PATTERN.matcher(afterCustomer);

		if (!matcher.find()) {
			log.warn("매출입 내역 content 접미사 추출 실패: {}", oldContent);
			return null;
		}

		String suffix = matcher.group(3);
		return newPrefix + suffix;
	}
}
