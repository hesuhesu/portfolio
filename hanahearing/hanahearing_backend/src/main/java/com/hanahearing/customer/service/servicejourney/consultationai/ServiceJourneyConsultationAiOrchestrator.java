package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import java.io.IOException;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

/**
 * 상담 저장(POST/PUT) 커밋 직후 ANOS 22항목 LLM 평가 파이프라인 조율.
 * 활성 여정 헤더는 GET 패널과 동일({@link ServiceJourneyHeadResolver#resolveActiveJourneyHead}).
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyConsultationAiOrchestrator {

	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;
	private final ConsultationAiCandidateBuilder candidateBuilder;
	private final ServiceJourneyConsultationAiClient consultationAiClient;
	private final ServiceJourneyConsultationAiApplier consultationAiApplier;

	/** 상담 트랜잭션 커밋 후 비동기 실행 예약 */
	public void scheduleAfterSave(Long customerId, Long consultationId, ConsultationAiSnapshot snapshot) {
		if (customerId == null || consultationId == null || snapshot == null) {
			return;
		}

		Runnable task = () -> runSafely(customerId, consultationId, snapshot);

		if (!TransactionSynchronizationManager.isSynchronizationActive()) {
			CompletableFuture.runAsync(task);
			return;
		}

		TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
			@Override
			public void afterCommit() {
				CompletableFuture.runAsync(task);
			}
		});
	}

	/** 백그라운드 실행 — 실패해도 상담 저장 응답·트랜잭션과 분리 */
	private void runSafely(Long customerId, Long consultationId, ConsultationAiSnapshot snapshot) {
		try {
			run(customerId, consultationId, snapshot);
		} catch (Exception e) {
			log.warn(
					"[consultation-ai] run failed customerId={} consultationId={}: {}",
					customerId,
					consultationId,
					e.getMessage(),
					e);
		}
	}

	/** 22항목 후보 → LLM → 항목당 1행 적재 + 통과 항목 AUTO 체크 → reconcile 1회 */
	void run(Long customerId, Long consultationId, ConsultationAiSnapshot snapshot) throws IOException {
		if (!snapshot.hasEvaluableContent()) {
			// 원문이 없으면 LLM을 호출하지 않고 평가 행도 남기지 않는다
			log.debug(
					"[consultation-ai] skip empty content customerId={} consultationId={}",
					customerId,
					consultationId);
			return;
		}

		ServiceJourneyDto journey = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		if (journey == null || journey.getServiceJourneyId() == null) {
			log.debug("[consultation-ai] no active journey customerId={}", customerId);
			return;
		}

		log.debug(
				"[consultation-ai] active journey customerId={} journeyId={} saleId={} experienceId={}",
				customerId,
				journey.getServiceJourneyId(),
				journey.getSaleId(),
				journey.getExperienceId());

		List<ServiceJourneyItemReconcileRow> reconcileRows =
				serviceJourneyMapper.selectJourneyStepItemsForReconcile(journey.getServiceJourneyId());
		List<ConsultationAiEvalCandidate> candidates = candidateBuilder.build(reconcileRows);

		if (candidates.isEmpty()) {
			log.debug(
					"[consultation-ai] no eval candidates customerId={} journeyId={}",
					customerId,
					journey.getServiceJourneyId());
			return;
		}

		List<ConsultationAiEvalRow> evaluations = consultationAiClient.evaluate(snapshot, candidates);
		int applied = consultationAiApplier.apply(consultationId, evaluations, candidates);
		serviceJourneyReconcileService.reconcileJourney(customerId, journey.getServiceJourneyId());

		log.info(
				"[consultation-ai] done customerId={} consultationId={} journeyId={} candidates={} llmRows={} applied={}",
				customerId,
				consultationId,
				journey.getServiceJourneyId(),
				candidates.size(),
				evaluations.size(),
				applied);
	}
}
