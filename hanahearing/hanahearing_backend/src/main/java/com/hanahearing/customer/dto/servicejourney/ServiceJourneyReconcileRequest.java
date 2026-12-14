package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 상세 진입 시 reconcile — 특정 여정만 지정할 때 사용 */
@Data
public class ServiceJourneyReconcileRequest {

	/** null 이면 포커스·COMMON 규칙으로 활성 여정 자동 선택 */
	private Long serviceJourneyId;
}
