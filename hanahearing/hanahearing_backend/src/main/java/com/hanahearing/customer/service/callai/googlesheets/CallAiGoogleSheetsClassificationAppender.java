package com.hanahearing.customer.service.callai.googlesheets;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.support.CallAiResultFlags;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Component;

/** GPT 분류 성공 직후 구글 시트 1행 append */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiGoogleSheetsClassificationAppender {

	private final CallAiGoogleSheetsEnricher googleSheetsEnricher;
	private final CallAiGoogleSheetsClient googleSheetsClient;

	/**
	 * 미등록 고객 + 신규상담 분류 + inquirySheetRow + 고객 leg + H열 중복 없을 때 append.
	 * 성공 시 행 번호(1-based), 그 외 empty.
	 */
	public Optional<Integer> tryAppendOnClassification(RequestRow request, ChatbotResponse response) {
		if (request == null || response == null) {
			return Optional.empty();
		}
		if (!CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED
				.equals(request.getCustomerResolutionStatus())) {
			return Optional.empty();
		}
		if (!CallAiResultFlags.isYes(response.getIsConsultation())) {
			return Optional.empty();
		}
		InquirySheetRow row = response.getInquirySheetRow();
		if (row == null) {
			return Optional.empty();
		}
		row = googleSheetsEnricher.overlayForClassification(request, row);
		String customerPhone = googleSheetsEnricher.resolveCustomerContactPhone(request);
		if (row == null || StringUtils.isBlank(customerPhone)) {
			return Optional.empty();
		}
		if (googleSheetsClient.isPhoneAlreadyRegistered(customerPhone)) {
			log.info("[call-ai-sheets] H열 중복으로 분류 시 append skip requestId={} phone={}",
					request.getRequestId(), customerPhone);
			return Optional.empty();
		}
		return googleSheetsClient.appendRow(row, request, "");
	}
}
