package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** reconcile 적용 결과 — 클라이언트가 GET 생략 가능 */
@Data
public class ServiceJourneyReconcileResponse {

	private boolean applied;
	private ServiceJourneyDto journey;
}
