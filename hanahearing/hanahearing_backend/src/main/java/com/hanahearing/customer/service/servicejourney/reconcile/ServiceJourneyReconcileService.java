package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepPolicy;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * reconcile 오케스트레이션: DB에서 항목을 읽고, 평가는 Loader·Evaluator에 맡긴 뒤 필요 시만 UPDATE.
 * <p>AUTO는 조건 만족 시 {@code true}로만 반영하고, 조건 불만족({@code false})일 때 체크 해제는 하지 않음.
 * 단, FILE_MIN_COUNT 항목은 첨부 기준 미달 시 AUTO 체크를 해제하고, EMA 싱크 항목은 스텝9 체크가 꺼지면 해제한다.
 * (평가 스냅샷은 한 번만 만들어 루프와 PATCH 시 “규칙이 체크를 요구하는지” 판단이 같은 기준을 쓰게 함.)
 * <p>반영 후 현재 스텝의 활성 템플릿 체크리스트가 1건 이상이면서 전부 체크면 {@link ServiceJourneyProgressDomainService#applyChecklistStepResult}로
 * 스텝 완료·다음 스텝 전진을 수행한다.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyReconcileService {

	private static final String AUTO = "AUTO";

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileContextLoader reconcileContextLoader;
	private final ServiceJourneyAutoRuleEvaluator autoRuleEvaluator;
	private final ServiceJourneyProgressDomainService progressDomainService;
	private final ServiceJourneyStepPolicy stepPolicy;

	/** DB 반영 여부: true면 체크 상태가 1건 이상 바뀜 또는 현재 스텝이 완료 전진됨 */
	@Transactional
	public boolean reconcileJourney(Long customerId, Long serviceJourneyId) {
		long totalStartedAt = System.nanoTime();
		long selectHeadStartedAt = System.nanoTime();
		ServiceJourneyDto head =
				serviceJourneyMapper.selectServiceJourneyByIdForCustomer(serviceJourneyId, customerId);
		long selectHeadElapsedMs = elapsedMs(selectHeadStartedAt);
		if (head == null) {
			log.info(
					"[perf][reconcile][engine] customerId={} serviceJourneyId={} selectHeadMs={} totalMs={} result=no-head",
					customerId,
					serviceJourneyId,
					selectHeadElapsedMs,
					elapsedMs(totalStartedAt));
			return false;
		}

		long selectRowsStartedAt = System.nanoTime();
		List<ServiceJourneyItemReconcileRow> rows =
				serviceJourneyMapper.selectJourneyStepItemsForReconcile(serviceJourneyId);
		long selectRowsElapsedMs = elapsedMs(selectRowsStartedAt);
		if (rows.isEmpty()) {
			log.info(
					"[perf][reconcile][engine] customerId={} serviceJourneyId={} selectHeadMs={} selectRowsMs={} totalMs={} result=no-rows",
					customerId,
					serviceJourneyId,
					selectHeadElapsedMs,
					selectRowsElapsedMs,
					elapsedMs(totalStartedAt));
			return maybeAdvanceCurrentStepAfterReconcile(customerId, serviceJourneyId, head);
		}

		// 첨부 집계·예약·청력도 등은 항목마다 다시 조회하지 않고 한 스냅샷으로 통일
		long snapshotStartedAt = System.nanoTime();
		ServiceJourneyReconcileEvaluationSnapshot snapshot =
				reconcileContextLoader.prepareEvaluationSnapshot(customerId, serviceJourneyId, head);
		long snapshotElapsedMs = elapsedMs(snapshotStartedAt);

		boolean any = false;
		int skippedByAnchorCount = 0;
		int evaluatedCount = 0;
		int autoCheckedCount = 0;
		long evaluateStartedAt = System.nanoTime();
		for (ServiceJourneyItemReconcileRow row : rows) {
			if (skipReconcileItemWhenAnchorsMissing(head, row.getStepNo())) {
				skippedByAnchorCount++;
				continue;
			}
			Boolean target =
					autoRuleEvaluator.evaluateItem(
							row, snapshot.attachmentByKey(), snapshot.domainContext());
			evaluatedCount++;
			// null: AUTO 규칙 없음·수동 전용·미지원 타입 → 이 행은 건드리지 않음
			if (target == null) {
				continue;
			}
			// AUTO는 true만 적용 — 단 FILE_MIN_COUNT·EMA 싱크는 기준 미달(FALSE)이면 체크를 해제
			if (!Boolean.TRUE.equals(target)) {
				if (Boolean.FALSE.equals(target) && isReleasableAutoItem(row)) {
					serviceJourneyMapper.updateJourneyStepItemChecked(
							row.getJourneyStepItemId(), false, null);
					any = true;
				}
				continue;
			}
			boolean current = Boolean.TRUE.equals(row.getIsChecked());
			if (current) {
				continue;
			}
			serviceJourneyMapper.updateJourneyStepItemChecked(row.getJourneyStepItemId(), true, AUTO);
			any = true;
			autoCheckedCount++;
		}
		long evaluateElapsedMs = elapsedMs(evaluateStartedAt);
		boolean advanced =
				maybeAdvanceCurrentStepAfterReconcile(customerId, serviceJourneyId, head);
		log.info(
				"[perf][reconcile][engine] customerId={} serviceJourneyId={} selectHeadMs={} selectRowsMs={} snapshotMs={} evaluateLoopMs={} totalMs={} rows={} evaluatedRows={} skippedByAnchorRows={} autoCheckedRows={} applied={} advancedCurrentStep={}",
				customerId,
				serviceJourneyId,
				selectHeadElapsedMs,
				selectRowsElapsedMs,
				snapshotElapsedMs,
				evaluateElapsedMs,
				elapsedMs(totalStartedAt),
				rows.size(),
				evaluatedCount,
				skippedByAnchorCount,
				autoCheckedCount,
				any,
				advanced);
		return any || advanced;
	}

	/**
	 * reconcile 반영 직후: 현재 스텝에 활성 템플릿 체크 항목이 1건 이상이면서 미체크 0이면 스텝 완료·전진
	 * — AUTO만으로 전부 채워진 경우(예: 스텝3 청력도) PATCH 없이도 다음 스텝으로 이어지게 함
	 */
	private boolean maybeAdvanceCurrentStepAfterReconcile(
			Long customerId, Long serviceJourneyId, ServiceJourneyDto head) {
		int currentStepNo =
				head.getCurrentStepNo() != null ? head.getCurrentStepNo() : 1;
		ServiceJourneyStepDto step =
				serviceJourneyMapper.selectJourneyStepForActiveJourney(
						customerId, serviceJourneyId, currentStepNo);
		if (step == null || step.getJourneyStepId() == null) {
			return false;
		}
		int totalItems =
				serviceJourneyMapper.countJourneyStepItemsWithActiveTemplate(step.getJourneyStepId());
		if (totalItems <= 0) {
			return false;
		}
		int unchecked =
				serviceJourneyMapper.countUncheckedJourneyStepItems(step.getJourneyStepId());
		if (unchecked != 0) {
			return false;
		}
		progressDomainService.applyChecklistStepResult(
				customerId, serviceJourneyId, step.getJourneyStepId(), currentStepNo, 0, currentStepNo);
		return true;
	}

	/**
	 * rule_type·도메인 reconcile 평가상 해당 항목이 반드시 체크(true)여야 하면 true — 조건 만족 시 수동
	 * 해제 불가(질문문서 Q2).
	 */
	public boolean itemRulesDemandChecked(
			Long customerId, Long serviceJourneyId, Long journeyStepItemId) {
		ServiceJourneyDto head =
				serviceJourneyMapper.selectServiceJourneyByIdForCustomer(
						serviceJourneyId, customerId);
		if (head == null) {
			return false;
		}
		List<ServiceJourneyItemReconcileRow> rows =
				serviceJourneyMapper.selectJourneyStepItemsForReconcile(serviceJourneyId);
		ServiceJourneyItemReconcileRow row =
				rows.stream()
						.filter(r -> journeyStepItemId.equals(r.getJourneyStepItemId()))
						.findFirst()
						.orElse(null);
		if (row == null) {
			return false;
		}
		String ruleType = row.getRuleType() != null ? row.getRuleType().trim() : null;
		// AUTO 판정 제외 타입은 snapshot 준비 없이 즉시 해제 허용한다.
		if (ruleType == null
				|| ruleType.isBlank()
				|| "MANUAL_ONLY".equals(ruleType)
				|| "MONTHS_FROM_SALE".equals(ruleType)) {
			return false;
		}
		if (skipReconcileItemWhenAnchorsMissing(head, row.getStepNo())) {
			return false;
		}
		// reconcileJourney()와 동일한 prepare 경로 → “해제 불가”와 실제 AUTO 체크가 어긋나지 않게 함
		ServiceJourneyReconcileEvaluationSnapshot snapshot =
				reconcileContextLoader.prepareEvaluationSnapshot(customerId, serviceJourneyId, head);
		Boolean target =
				autoRuleEvaluator.evaluateItem(
						row, snapshot.attachmentByKey(), snapshot.domainContext());
		return Boolean.TRUE.equals(target);
	}

	/**
	 * 스텝 1~6 : 스킵 없음 · 스텝 7 : 체험·판매 둘 다 없을 때만 스킵 · 스텝 8+ : experience_id 없으면 스킵
	 */
	private boolean skipReconcileItemWhenAnchorsMissing(
			ServiceJourneyDto head, Integer stepNo) {
		if (stepNo == null) {
			return false;
		}
		return stepPolicy.shouldSkipReconcileByAnchors(
				stepNo, head.getExperienceId(), head.getSaleId());
	}

	/**
	 * 판정 FALSE일 때 해제하는 체크 행.
	 * FILE_MIN_COUNT는 AUTO가 체크한 행만, EMA 싱크(스텝10·11·12)는 수동 변경이 막혀 있으므로 체크된 행 전부.
	 */
	private static boolean isReleasableAutoItem(ServiceJourneyItemReconcileRow row) {
		if (!Boolean.TRUE.equals(row.getIsChecked())) {
			return false;
		}
		if (ServiceJourneyAutoRuleEvaluator.RULE_HANACARE_APP_USAGE_SYNC.equals(row.getRuleType())) {
			return true;
		}
		return "FILE_MIN_COUNT".equals(row.getRuleType()) && AUTO.equals(row.getCheckedBy());
	}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}
}
