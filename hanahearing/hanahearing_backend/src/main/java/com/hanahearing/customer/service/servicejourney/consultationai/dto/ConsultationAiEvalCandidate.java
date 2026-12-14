package com.hanahearing.customer.service.servicejourney.consultationai.dto;

/** LLM 평가·AUTO 적용 공통 후보 (criteria ∩ reconcile 행) */
public record ConsultationAiEvalCandidate(
		long templateItemId,
		long journeyStepItemId,
		int stepNo,
		String itemLabel,
		String acceptanceCriteria,
		boolean alreadyChecked) {}
