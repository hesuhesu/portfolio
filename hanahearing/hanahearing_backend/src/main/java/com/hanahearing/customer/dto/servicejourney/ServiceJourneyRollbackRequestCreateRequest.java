package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 가맹 — 여정 스텝 롤백 요청 */
@Data
public class ServiceJourneyRollbackRequestCreateRequest {
	/** 요청 사유(필수) */
	private String requestReason;
}
