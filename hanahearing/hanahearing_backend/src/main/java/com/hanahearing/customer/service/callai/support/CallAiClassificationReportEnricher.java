package com.hanahearing.customer.service.callai.support;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewConsultationDraft;
import com.hanahearing.report.CaseReportGenerateRequest;
import com.hanahearing.report.CaseReportLlmService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** 분류 직후 상담 draft에 CaseReport 초안·CARP 빈 값 경고 */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiClassificationReportEnricher {

	private final CaseReportLlmService caseReportLlmService;

	/** 상담 포함일 때 보고서 평문 초안만 채움(실패 시 로그만) */
	public void fillReportPreview(RequestRow request, ReviewConsultationDraft consultationDraft,
			String transcriptText) {
		try {
			CaseReportGenerateRequest reportReq = CaseReportGenerateRequest.builder()
					.complain(CallAiStrings.emptyIfNull(consultationDraft.getComplain()))
					.action(CallAiStrings.emptyIfNull(consultationDraft.getAction()))
					.record(CallAiStrings.emptyIfNull(consultationDraft.getRecord()))
					.plan(CallAiStrings.emptyIfNull(consultationDraft.getPlan()))
					.transcript(transcriptText == null ? "" : transcriptText)
					.audiogram(null)
					.franchiseName(request.getFranchiseName() == null ? "" : request.getFranchiseName())
					.managerName("")
					.build();
			String reportPlain = caseReportLlmService.generateCaseReport(reportReq, null);
			if (reportPlain != null && !reportPlain.isBlank()) {
				consultationDraft.setReportPreviewText(reportPlain.trim());
			}
		} catch (Exception e) {
			log.warn(
					"[call-ai] 분류 후 보고서 초안 생성 실패(분류 저장은 계속) requestId={}",
					request.getRequestId(),
					e);
		}
	}

	/** isConsultation=1 인데 CARP가 모두 비면 경고 */
	public void logIfCarpEmpty(Long requestId, ReviewConsultationDraft consultationDraft) {
		if (consultationDraft == null) {
			return;
		}
		if (!CallAiStrings.emptyIfNull(consultationDraft.getComplain()).isBlank()
				|| !CallAiStrings.emptyIfNull(consultationDraft.getAction()).isBlank()
				|| !CallAiStrings.emptyIfNull(consultationDraft.getRecord()).isBlank()
				|| !CallAiStrings.emptyIfNull(consultationDraft.getPlan()).isBlank()) {
			return;
		}
		log.warn("[call-ai] isConsultation=1 인데 CARP(complain/action/record/plan)가 모두 비어 있음 requestId={}",
				requestId);
	}
}
