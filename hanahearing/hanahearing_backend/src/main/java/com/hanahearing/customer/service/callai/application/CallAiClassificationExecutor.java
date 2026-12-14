package com.hanahearing.customer.service.callai.application;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.CallAiClassificationClient;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.support.CallAiCustomerConsultationContextBuilder;
import com.hanahearing.customer.service.callai.support.CallAiTranscriptTextLoader;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/** transcript 준비 여부를 확인하고 Claude 분류를 실행한다. */
@Service
@RequiredArgsConstructor
@Slf4j
public class CallAiClassificationExecutor {

	private final CallAiClassificationMapper mapper;
	private final CallAiClassificationClient client;
	private final CallAiCustomerConsultationContextBuilder consultationContextBuilder;
	private final CallAiTranscriptTextLoader transcriptTextLoader;
	private final CallAiClassificationResultWriter resultWriter;

	/** 두 파일이 모두 준비됐으면 분류를 시작한다. */
	public void classifyIfReady(Long requestId) {
		RequestRow request = mapper.selectRequestById(requestId);
		if (request == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		int updated = mapper.markClassifyingIfEligible(requestId, LocalDateTime.now());
		if (updated != 1) {
			return;
		}

		try {
			String transcriptText = transcriptTextLoader.readMainTranscript(request);
			ChatbotResponse response = client.classify(buildChatbotRequest(request, transcriptText));
			resultWriter.saveSuccess(request, response, transcriptText);
		} catch (CommonException e) {
			throw e;
		} catch (Exception e) {
			log.error("[call-ai] classify failed requestId={}", requestId, e);
			resultWriter.saveFailure(request, e);
		}
	}

	/** 분류 직전에 stt 보조 파일·컨텍스트를 붙여 LLM 요청 모델로 조립한다. */
	private ChatbotRequest buildChatbotRequest(RequestRow request, String transcriptText) {
		String sttText = transcriptTextLoader.readSttText(request.getRequestId());
		String consultationContext = consultationContextBuilder.buildSummaryText(request);
		boolean isNewCustomer = CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED
				.equals(request.getCustomerResolutionStatus());
		return ChatbotRequest.builder()
				.requestId(request.getRequestId())
				.customerId(request.getCustomerId())
				.customerName(request.getCustomerName())
				.customerAlias(request.getCustomerAlias())
				.franchiseId(request.getFranchiseId())
				.franchiseName(request.getFranchiseName())
				.dbid(request.getDbid())
				.caller(request.getCaller())
				.callee(request.getCallee())
				.transcriptText(transcriptText)
				.sttText(sttText)
				.customerConsultationContext(consultationContext)
				.newCustomer(isNewCustomer)
				.build();
	}
}
