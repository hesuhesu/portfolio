package com.hanahearing.customer.service.callai.application;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewConsultationDraft;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewReserveDraft;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.CallAiFailureCodes;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.service.callai.assembler.CallAiDraftAssembler;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClassificationAppender;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsEnricher;
import com.hanahearing.customer.service.callai.support.CallAiClassificationReportEnricher;
import com.hanahearing.customer.service.callai.support.CallAiResultFlags;
import java.util.Optional;
import java.time.LocalDateTime;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/** GPT 분류 성공/실패 결과를 DB에 저장하고 review 상태를 전이한다. */
@Service
@RequiredArgsConstructor
public class CallAiClassificationResultWriter {

	private final CallAiClassificationMapper mapper;
	private final CallAiDraftAssembler draftAssembler;
	private final CallAiClassificationReportEnricher reportEnricher;
	private final CallAiGoogleSheetsEnricher googleSheetsEnricher;
	private final CallAiGoogleSheetsClassificationAppender googleSheetsClassificationAppender;

	public void saveSuccess(RequestRow request, ChatbotResponse response, String transcriptText) {
		draftAssembler.validateChatbotResponse(response);
		boolean isNewCustomer = CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED
				.equals(request.getCustomerResolutionStatus());
		if (isNewCustomer) {
			InquirySheetRow sheetRow = draftAssembler.normalizeInquirySheetRow(
					response.getInquirySheetRow());
			googleSheetsEnricher.applyCustomerContactNumber(request, sheetRow);
			response.setInquirySheetRow(sheetRow);
		}
		ReviewReserveDraft reserveDraft = draftAssembler.normalizeReservationDraft(request,
				response.getReservationDraft());
		ReviewConsultationDraft consultationDraft = draftAssembler.normalizeConsultationDraft(
				request, response.getConsultationDraft());
		if (CallAiResultFlags.isYes(response.getIsConsultation())) {
			reportEnricher.logIfCarpEmpty(request.getRequestId(), consultationDraft);
			reportEnricher.fillReportPreview(request, consultationDraft, transcriptText);
		}
		ResultRow existing = mapper.selectResultByRequestId(request.getRequestId());
		ResultRow row = ResultRow.builder()
				.requestId(request.getRequestId())
				.customerId(request.getCustomerId())
				.dbid(request.getDbid())
				.isReservation(response.getIsReservation())
				.isConsultation(response.getIsConsultation())
				.classificationReason(response.getReason())
				.gptModel(response.getModel())
				.promptVersion(response.getPromptVersion())
				.rawResponseJson(draftAssembler.writeJson(response))
				.reservationDraftJson(draftAssembler.writeJson(reserveDraft))
				.consultationDraftJson(draftAssembler.writeJson(consultationDraft))
				.reviewStatus(resolveReviewStatus(request))
				.retryCount(existing == null ? 0 : existing.getRetryCount())
				.build();
		if (existing == null) {
			mapper.insertResult(row);
		} else {
			mapper.updateResultSuccess(row);
		}
		Optional<Integer> googleSheetRow = googleSheetsClassificationAppender
				.tryAppendOnClassification(request, response);
		googleSheetRow.ifPresent(rowNum -> mapper.updateResultGoogleSheetRowNumber(
				request.getRequestId(), rowNum));
		if (!hasReservationOrConsultation(response)) {
			mapper.updateResultNoActionRequired(request.getRequestId());
			mapper.updateRequestNoActionRequired(request.getRequestId(), LocalDateTime.now());
			return;
		}
		mapper.updateRequestPendingReview(request.getRequestId(), LocalDateTime.now());
	}

	public void saveFailure(RequestRow request, Exception error) {
		ResultRow existing = mapper.selectResultByRequestId(request.getRequestId());
		ResultRow row = ResultRow.builder()
				.requestId(request.getRequestId())
				.customerId(request.getCustomerId())
				.dbid(request.getDbid())
				.isReservation(0)
				.isConsultation(0)
				.classificationReason("분류 실패")
				.rawResponseJson(draftAssembler.writeJson(Map.of("error", error.getMessage())))
				.reservationDraftJson(draftAssembler.writeJson(draftAssembler.defaultReserveDraft(request)))
				.consultationDraftJson(
						draftAssembler.writeJson(draftAssembler.defaultConsultationDraft(request)))
				.reviewStatus(CallAiClassificationStatus.FAILED)
				.failureCode(CallAiFailureCodes.resolveFailureCode(error))
				.failureMessage(error.getMessage())
				.retryCount(existing == null ? 1 : existing.getRetryCount() + 1)
				.build();
		if (existing == null) {
			mapper.insertResult(row);
		} else {
			mapper.updateResultFailure(row);
		}
		mapper.updateRequestFailed(request.getRequestId(), LocalDateTime.now());
	}

	private static boolean hasReservationOrConsultation(ChatbotResponse response) {
		return CallAiResultFlags.hasReservationOrConsultation(
				response.getIsReservation(), response.getIsConsultation());
	}

	private static String resolveReviewStatus(RequestRow request) {
		return CallAiClassificationStatus.RESOLUTION_RESOLVED
				.equals(request.getCustomerResolutionStatus())
						? CallAiClassificationStatus.PENDING_REVIEW
						: CallAiClassificationStatus.WAITING_CUSTOMER_RESOLUTION;
	}
}
