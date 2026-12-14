package com.hanahearing.customer.service.callai.support;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.service.ConsultationService;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardOwnedHearingAidItemData;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import com.hanahearing.product.dto.ProductDetailData;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/**
 * 고객 상세 상담 탭(tab=2)과 동일 소스로 최근 상담 카드를 조회해 LLM용 요약 문자열을 만든다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiCustomerConsultationContextBuilder {

	private final ConsultationService consultationService;
	private final CallAiProperties callAiProperties;

	/** customerId 없으면 빈 문자열. 조회 실패 시에도 빈 문자열로 폴백해 분류는 계속한다. */
	public String buildSummaryText(RequestRow request) {
		if (request == null || request.getCustomerId() == null || request.getCustomerId() <= 0) {
			return "";
		}
		try {
			GetCustomerMiddleCardReq req = GetCustomerMiddleCardReq.builder()
					.customerId(request.getCustomerId())
					.franchiseId(request.getFranchiseId())
					.tab("2")
					.keyword("")
					.build();
			List<ConsultationCardData> cards = consultationService.getConsultationForCustomerMiddleCard(req);
			if (cards == null || cards.isEmpty()) {
				log.debug("[call-ai] no consultation cards for customerId={}", request.getCustomerId());
				return "";
			}
			int maxCards = Math.max(1, callAiProperties.getConsultationSummary().getMaxCards());
			List<ConsultationCardData> slice = cards.stream().limit(maxCards).toList();
			StringBuilder sb = new StringBuilder();
			int idx = 1;
			for (ConsultationCardData c : slice) {
				if (idx > 1) {
					sb.append("\n---\n");
				}
				sb.append("[카드 ").append(idx++).append("]\n");
				if (c.getConsultationDate() != null) {
					sb.append("일시: ").append(c.getConsultationDate()).append('\n');
				}
				appendLine(sb, "분류", joinTypes(c.getType1(), c.getType2()));
				appendLine(sb, "제목", plainText(c.getTitle()));
				appendLine(sb, "C", plainText(c.getComplain()));
				appendLine(sb, "A", plainText(c.getAction()));
				appendLine(sb, "R", plainText(c.getRecord()));
				appendLine(sb, "P", plainText(c.getPlan()));
				String aids = summarizeHearingAids(c.getHearingAidInfoList());
				if (StringUtils.hasText(aids)) {
					sb.append("보청기: ").append(aids).append('\n');
				}
			}
			String out = sb.toString().trim();
			log.info("[call-ai] consultation context built requestId={}, charLength={}",
					request.getRequestId(), out.length());
			return out;
		} catch (Exception e) {
			log.warn("[call-ai] consultation context build failed requestId={}, customerId={}",
					request.getRequestId(), request.getCustomerId(), e);
			return "";
		}
	}

	private static void appendLine(StringBuilder sb, String label, String value) {
		if (!StringUtils.hasText(value)) {
			return;
		}
		sb.append(label).append(": ").append(value.trim()).append('\n');
	}

	private static String joinTypes(String type1, String type2) {
		String t1 = plainText(type1);
		String t2 = plainText(type2);
		if (!StringUtils.hasText(t1) && !StringUtils.hasText(t2)) {
			return "";
		}
		if (!StringUtils.hasText(t2)) {
			return t1;
		}
		if (!StringUtils.hasText(t1)) {
			return t2;
		}
		return t1 + " / " + t2;
	}

	private static String plainText(String s) {
		if (s == null) {
			return "";
		}
		return s.replaceAll("<[^>]+>", " ").replaceAll("\\s+", " ").trim();
	}

	private static String summarizeHearingAids(List<CustomerMiddleCardOwnedHearingAidItemData> list) {
		if (list == null || list.isEmpty()) {
			return "";
		}
		return list.stream()
				.map(aid -> {
					String side = plainText(aid.getSide());
					String serial = plainText(aid.getSerialNumber());
					String name = productName(aid.getProductDetailData());
					StringBuilder one = new StringBuilder();
					if (StringUtils.hasText(side)) {
						one.append(side);
					}
					if (StringUtils.hasText(serial)) {
						if (one.length() > 0) {
							one.append(' ');
						}
						one.append("S/N:").append(serial);
					}
					if (StringUtils.hasText(name)) {
						if (one.length() > 0) {
							one.append(' ');
						}
						one.append(name);
					}
					return one.toString();
				})
				.filter(StringUtils::hasText)
				.collect(Collectors.joining(" | "));
	}

	private static String productName(ProductDetailData p) {
		if (p == null) {
			return "";
		}
		if (StringUtils.hasText(p.getProductNameKor())) {
			return Objects.toString(p.getProductNameKor(), "");
		}
		return Objects.toString(p.getProductName(), "");
	}
}
