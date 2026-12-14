package com.hanahearing.customer.service.servicejourney.consultationai.dto;

/** LLM evaluations[] 1행. is_passed 는 DB 컬럼과 동일한 의미 */
public record ConsultationAiEvalRow(long templateItemId, boolean isPassed, String reason) {}
