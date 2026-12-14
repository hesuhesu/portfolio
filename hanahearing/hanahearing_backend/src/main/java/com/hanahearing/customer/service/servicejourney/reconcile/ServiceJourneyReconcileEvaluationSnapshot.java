package com.hanahearing.customer.service.servicejourney.reconcile;

import java.util.Map;

/** reconcile 한 번(또는 단건 rule 검증 한 번)에 쓸 평가 입력 묶음 */
public record ServiceJourneyReconcileEvaluationSnapshot(
		Map<String, Integer> attachmentByKey, ServiceJourneyReconcileDomainContext domainContext) {}
