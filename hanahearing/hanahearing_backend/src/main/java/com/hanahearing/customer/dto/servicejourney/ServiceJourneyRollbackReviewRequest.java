package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 본부 — 여정 롤백 승인/거절 */
@Data
public class ServiceJourneyRollbackReviewRequest {
	/** APPROVED | REJECTED */
	private String status;
	private String reviewMemo;
}
