package com.hanahearing.customer.service.callai.googlesheets;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.service.callai.application.CallAiCustomerResolutionService.ResolvedCustomer;
import com.hanahearing.customer.service.callai.assembler.CallAiDraftAssembler;
import com.hanahearing.domain.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** confirm 시 DB에 저장된 시트 행 번호가 있으면 구글 시트 행을 update */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiGoogleSheetsConfirmAppender {

	private final CallAiDraftAssembler draftAssembler;
	private final CallAiGoogleSheetsEnricher googleSheetsEnricher;
	private final CallAiGoogleSheetsClient googleSheetsClient;

	/**
	 * 분류 시 append된 행이 있으면 고객명·주소·담당자·예약여부 등을 update.
	 * 행 번호 없으면 아무 것도 하지 않음(append 재시도 없음).
	 */
	public boolean tryUpdateOnConfirm(
			boolean saveReservation,
			boolean needsReservation,
			RequestRow request,
			ResultRow result,
			ResolvedCustomer resolvedCustomer,
			User user) {
		Integer rowNumber = result == null ? null : result.getGoogleSheetRowNumber();
		if (rowNumber == null || rowNumber < 1) {
			return false;
		}
		InquirySheetRow baseRow = draftAssembler.extractInquirySheetRowFromRaw(
				result.getRawResponseJson());
		if (baseRow == null) {
			log.warn("[call-ai-sheets] confirm update skip — inquirySheetRow 없음 requestId={}",
					request.getRequestId());
			return false;
		}
		InquirySheetRow row = googleSheetsEnricher.overlayForConfirmUpdate(
				baseRow,
				resolvedCustomer.customerId(),
				request,
				saveReservation,
				needsReservation);
		String managerName = googleSheetsEnricher.resolveManagerName(user);
		return googleSheetsClient.updateRow(rowNumber, row, request, managerName);
	}
}
