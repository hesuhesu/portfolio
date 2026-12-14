package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyAttachmentDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistItemPatch;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistPatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyForceCompleteRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyScheduledDatePatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepMemoPatchRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.file.ServiceJourneyAttachmentService;
import com.hanahearing.customer.service.servicejourney.reconcile.HanacareAppUsageAutoCheckService;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyAutoRuleEvaluator;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

/** 서비스여정 스텝 단위 명령(체크/메모/예정일/첨부) 처리 전담 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyStepCommandFacade {

	private static final String CHECKED_BY_USER = "USER";
	private static final int FORCE_COMPLETE_REASON_MAX_LENGTH = 1000;

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;
	private final HanacareAppUsageAutoCheckService hanacareAppUsageAutoCheckService;
	private final ServiceJourneyDetailAssembler detailAssembler;
	private final ServiceJourneyAttachmentService attachmentService;
	private final ServiceJourneyProgressDomainService progressDomainService;
	private final JourneyStepCommandContextResolver stepContextResolver;

	/**
	 * 체크리스트 수동 반영. 현재 진행 스텝에서는 AUTO 조건 충족 항목 해제 불가.
	 * 7일 창·본부 언락 등 과거 스텝 재수정에서는 해제를 허용한다.
	 */
	public ServiceJourneyGetResponse patchStepChecklist(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyChecklistPatchRequest request) {
		log.debug(
				"service_journey patch checklist customerId={} userId={} stepNo={}",
				customerId,
				userId,
				stepNo);
		long totalStartedAt = System.nanoTime();
		if (request == null || request.getItems() == null || request.getItems().isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		long resolveContextStartedAt = System.nanoTime();
		JourneyStepCommandContext context = stepContextResolver.resolve(customerId, stepNo, true);
		long resolveContextElapsedMs = elapsedMs(resolveContextStartedAt);

		long selectItemsStartedAt = System.nanoTime();
		List<ServiceJourneyItemDto> existing =
				serviceJourneyMapper.selectJourneyStepItemsByJourneyStepId(context.step().getJourneyStepId());
		long selectItemsElapsedMs = elapsedMs(selectItemsStartedAt);
		Map<Long, ServiceJourneyItemDto> byItemId = new LinkedHashMap<>();
		for (ServiceJourneyItemDto row : existing) {
			byItemId.put(row.getJourneyStepItemId(), row);
		}

		// CURRENT만 AUTO 해제 금지 — WITHIN_WINDOW / HQ_UNLOCKED 재수정은 해제 허용
		boolean enforceAutoUncheckForbid = isCurrentProgressStep(context);

		long validateRulesStartedAt = System.nanoTime();
		for (ServiceJourneyChecklistItemPatch patch : request.getItems()) {
			if (patch.getJourneyStepItemId() == null || patch.getChecked() == null) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST);
			}
			ServiceJourneyItemDto row = byItemId.get(patch.getJourneyStepItemId());
			if (row == null) {
				throw new CommonException(ExceptionCode.NO_MATCH_DATA);
			}
			// EMA 싱크 행(스텝10·11·12)은 스텝9 「하나케어 앱 사용 기록」을 따르므로 수동 변경 불가
			if (ServiceJourneyAutoRuleEvaluator.RULE_HANACARE_APP_USAGE_SYNC.equals(row.getRuleType())) {
				throw new CommonException(ExceptionCode.INVALID_REQUEST);
			}
			if (Boolean.FALSE.equals(patch.getChecked())
					&& enforceAutoUncheckForbid
					&& serviceJourneyReconcileService.itemRulesDemandChecked(
							customerId, context.serviceJourneyId(), patch.getJourneyStepItemId())) {
				throw new CommonException(
						ExceptionCode.SERVICE_JOURNEY_CHECKLIST_UNCHECK_FORBIDDEN);
			}
		}
		long validateRulesElapsedMs = elapsedMs(validateRulesStartedAt);

		long updateItemsStartedAt = System.nanoTime();
		boolean trialAuthChecked = false;
		boolean usageRecordPatched = false;
		for (ServiceJourneyChecklistItemPatch patch : request.getItems()) {
			boolean checked = Boolean.TRUE.equals(patch.getChecked());
			serviceJourneyMapper.updateJourneyStepItemChecked(
					patch.getJourneyStepItemId(), checked, checked ? CHECKED_BY_USER : null);
			String itemLabel = byItemId.get(patch.getJourneyStepItemId()).getItemLabel();
			trialAuthChecked |=
					checked && HanacareAppUsageAutoCheckService.TRIAL_AUTH_LABEL.equals(itemLabel);
			usageRecordPatched |= HanacareAppUsageAutoCheckService.USAGE_RECORD_LABEL.equals(itemLabel);
		}
		long updateItemsElapsedMs = elapsedMs(updateItemsStartedAt);

		long progressApplyStartedAt = System.nanoTime();
		int unchecked =
				serviceJourneyMapper.countUncheckedJourneyStepItems(context.step().getJourneyStepId());
		progressDomainService.applyChecklistStepResult(
				customerId,
				context.serviceJourneyId(),
				context.step().getJourneyStepId(),
				context.stepNo(),
				unchecked,
				context.head().getCurrentStepNo());
		long progressApplyElapsedMs = elapsedMs(progressApplyStartedAt);
		// 스텝8 인증 체크 → 앱 코드가 있으면 「하나케어 앱 사용 기록」 발동 (발동 시 내부에서 reconcile)
		if (trialAuthChecked) {
			hanacareAppUsageAutoCheckService.onTrialAuthChecked(customerId, context.serviceJourneyId());
		}
		// 「하나케어 앱 사용 기록」 수동 변경 → 스텝10·11·12 EMA 싱크
		if (usageRecordPatched) {
			serviceJourneyReconcileService.reconcileJourney(customerId, context.serviceJourneyId());
		}

		long assembleStartedAt = System.nanoTime();
		ServiceJourneyGetResponse response =
				detailAssembler.buildGetResponse(customerId, context.serviceJourneyId());
		long assembleElapsedMs = elapsedMs(assembleStartedAt);
		log.info(
				"[perf][checklist][service] customerId={} userId={} serviceJourneyId={} stepNo={} requestItems={} resolveHeadMs={} selectStepMs={} selectItemsMs={} validateRulesMs={} updateItemsMs={} applyProgressMs={} assembleMs={} totalMs={}",
				customerId,
				userId,
				context.serviceJourneyId(),
				context.stepNo(),
				request.getItems().size(),
				resolveContextElapsedMs,
				0,
				selectItemsElapsedMs,
				validateRulesElapsedMs,
				updateItemsElapsedMs,
				progressApplyElapsedMs,
				assembleElapsedMs,
				elapsedMs(totalStartedAt));
		return response;
	}

	/** 현재 스텝 강제 완료 — 사유를 저장하고 체크리스트와 무관하게 다음 스텝으로 전진 */
	public ServiceJourneyGetResponse patchStepForceComplete(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyForceCompleteRequest request) {
		log.debug(
				"service_journey force complete customerId={} userId={} stepNo={}",
				customerId,
				userId,
				stepNo);
		String reason = request != null ? request.getReason() : null;
		if (reason == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		reason = reason.trim();
		if (reason.isEmpty() || reason.length() > FORCE_COMPLETE_REASON_MAX_LENGTH) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}

		JourneyStepCommandContext context = stepContextResolver.resolve(customerId, stepNo, true);
		progressDomainService.applyForceComplete(
				customerId,
				context.serviceJourneyId(),
				context.step().getJourneyStepId(),
				context.stepNo(),
				reason,
				context.head().getCurrentStepNo());
		return detailAssembler.buildGetResponse(customerId, context.serviceJourneyId());
	}

	/** 스텝 예정일 설정·해제 (활성 여정 내 임의 스텝) */
	public ServiceJourneyGetResponse patchStepScheduledDate(
			Long customerId, int stepNo, ServiceJourneyScheduledDatePatchRequest request) {
		progressDomainService.validateStepNoRange(stepNo);
		// 예정일 도메인은 스텝 8~12만 (1~7은 미사용)
		if (stepNo <= 7) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if (request == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		JourneyStepCommandContext context = stepContextResolver.resolve(customerId, stepNo, false);
		serviceJourneyMapper.updateJourneyStepScheduledDate(
				context.step().getJourneyStepId(), request.getScheduledDate());
		return detailAssembler.buildGetResponse(customerId, context.serviceJourneyId());
	}

	/** 현재 스텝 메모 저장/삭제 (포커스 아웃 자동 저장) */
	public ServiceJourneyGetResponse patchStepMemo(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyStepMemoPatchRequest request) {
		log.debug(
				"service_journey patch memo customerId={} userId={} stepNo={}",
				customerId,
				userId,
				stepNo);
		if (request == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		JourneyStepCommandContext context = stepContextResolver.resolve(customerId, stepNo, false);
		String nextMemo = request.getMemo();
		if (nextMemo != null && nextMemo.trim().isEmpty()) {
			nextMemo = null;
		}
		serviceJourneyMapper.updateJourneyStepMemo(context.step().getJourneyStepId(), nextMemo);
		return detailAssembler.buildGetResponse(customerId, context.serviceJourneyId());
	}

	/** 스텝 첨부 업로드 — 해당 스텝 체크리스트 template_item_id 필수, 업로드 후 reconcile */
	public ServiceJourneyGetResponse postStepAttachment(
			Long customerId,
			Long userId,
			int stepNo,
			Long templateItemId,
			MultipartFile file) {
		log.debug(
				"service_journey post attachment customerId={} userId={} stepNo={} templateItemId={}",
				customerId,
				userId,
				stepNo,
				templateItemId);
		long totalStartedAt = System.nanoTime();
		long resolveContextStartedAt = System.nanoTime();
		JourneyStepCommandContext context = stepContextResolver.resolve(customerId, stepNo, false);
		long resolveContextElapsedMs = elapsedMs(resolveContextStartedAt);
		long storeAttachmentStartedAt = System.nanoTime();
		attachmentService.storeStepAttachment(
				customerId, context.serviceJourneyId(), stepNo, templateItemId, file);
		long storeAttachmentElapsedMs = elapsedMs(storeAttachmentStartedAt);

		long reconcileStartedAt = System.nanoTime();
		serviceJourneyReconcileService.reconcileJourney(customerId, context.serviceJourneyId());
		long reconcileElapsedMs = elapsedMs(reconcileStartedAt);
		long assembleStartedAt = System.nanoTime();
		ServiceJourneyGetResponse response =
				detailAssembler.buildGetResponse(customerId, context.serviceJourneyId());
		long assembleElapsedMs = elapsedMs(assembleStartedAt);
		log.info(
				"[perf][attachment][service] customerId={} userId={} serviceJourneyId={} stepNo={} templateItemId={} resolveHeadMs={} storeAttachmentMs={} reconcileMs={} assembleMs={} totalMs={}",
				customerId,
				userId,
				context.serviceJourneyId(),
				stepNo,
				templateItemId,
				resolveContextElapsedMs,
				storeAttachmentElapsedMs,
				reconcileElapsedMs,
				assembleElapsedMs,
				elapsedMs(totalStartedAt));
		return response;
	}

	/** 스텝 첨부 소프트삭제 + 물리 파일 삭제 후 reconcile */
	public ServiceJourneyGetResponse deleteStepAttachment(Long customerId, Long attachmentId) {
		ServiceJourneyAttachmentDto row =
				attachmentService.getAttachmentForCustomerOrThrow(customerId, attachmentId);
		Long serviceJourneyId = row.getServiceJourneyId();
		ServiceJourneyDto head =
				serviceJourneyMapper.selectServiceJourneyByIdForCustomer(serviceJourneyId, customerId);
		if (head == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		if (row.getStepNo() == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		progressDomainService.requireExperienceAnchorForStep(head, row.getStepNo());
		attachmentService.softDeleteAttachmentAndCleanup(row);
		serviceJourneyReconcileService.reconcileJourney(customerId, serviceJourneyId);
		return detailAssembler.buildGetResponse(customerId, serviceJourneyId);
	}

	/** 여정 진행 중이고 stepNo가 current_step_no인 경우만 CURRENT — 재수정 창과 구분 */
	private static boolean isCurrentProgressStep(JourneyStepCommandContext context) {
		ServiceJourneyDto head = context.head();
		if (head == null || head.getCompletedAt() != null || head.getCurrentStepNo() == null) {
			return false;
		}
		return context.stepNo() == head.getCurrentStepNo();
	}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}
}
