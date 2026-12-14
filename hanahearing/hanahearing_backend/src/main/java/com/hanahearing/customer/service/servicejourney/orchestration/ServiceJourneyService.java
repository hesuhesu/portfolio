package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistPatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyForceCompleteRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyFocusDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyFocusRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyReconcileRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyReconcileResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRestartFromStepRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestCreateRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyScheduledDatePatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepMemoPatchRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

/**
 * 서비스 여정 유스케이스 진입점. “어떤 헤더가 활성인가”는 {@link ServiceJourneyHeadResolver},
 * “AUTO 체크 판정”은 {@link ServiceJourneyReconcileService}·하위 컴포넌트에 위임.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyService {

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;
	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyDetailAssembler detailAssembler;
	private final ServiceJourneyStepCommandFacade stepCommandFacade;
	private final ServiceJourneyFocusTransitionUseCase focusTransitionUseCase;
	private final ServiceJourneyRetrackUseCase retrackUseCase;
	private final ServiceJourneyRestartFromStepUseCase restartFromStepUseCase;
	private final ServiceJourneyRollbackUseCase rollbackUseCase;

	/**
	 * 응답의 focus는 그대로 노출하고, journey 본문은 항상 “활성 헤더 + 스텝 적재”로 채움(포커스 없으면 COMMON).
	 */
	@Transactional
	public ServiceJourneyGetResponse getServiceJourney(Long customerId) {
		long totalStartedAt = System.nanoTime();
		ServiceJourneyGetResponse response = new ServiceJourneyGetResponse();
		long focusStartedAt = System.nanoTime();
		ServiceJourneyFocusDto focus = serviceJourneyMapper.selectCustomerJourneyFocus(customerId);
		response.setFocus(focus);
		long focusElapsedMs = elapsedMs(focusStartedAt);

		long resolveHeadStartedAt = System.nanoTime();
		ServiceJourneyDto journey = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		long resolveHeadElapsedMs = elapsedMs(resolveHeadStartedAt);
		long detailLoadStartedAt = System.nanoTime();
		detailAssembler.loadJourneyDetails(journey);
		long detailLoadElapsedMs = elapsedMs(detailLoadStartedAt);
		response.setJourney(journey);
		log.info(
				"[perf][service-journey][service] customerId={} focusMs={} resolveHeadMs={} loadDetailMs={} totalMs={}",
				customerId,
				focusElapsedMs,
				resolveHeadElapsedMs,
				detailLoadElapsedMs,
				elapsedMs(totalStartedAt));
		return response;
	}

	/** 상세 진입 1회 — rule_type·도메인 기반 AUTO 체크 반영 후 journey 포함 */
	@Transactional
	public ServiceJourneyReconcileResponse reconcileServiceJourney(
			Long customerId, Long userId, ServiceJourneyReconcileRequest request) {
		log.debug("service_journey reconcile customerId={} userId={}", customerId, userId);
		long totalStartedAt = System.nanoTime();
		Long requestedServiceJourneyId =
				request != null ? request.getServiceJourneyId() : null;
		long resolveHeadStartedAt = System.nanoTime();
		ServiceJourneyDto head = serviceJourneyHeadResolver.resolveHeadForReconcile(customerId, request);
		long resolveHeadElapsedMs = elapsedMs(resolveHeadStartedAt);
		if (head == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		long reconcileStartedAt = System.nanoTime();
		boolean applied =
				serviceJourneyReconcileService.reconcileJourney(customerId, head.getServiceJourneyId());
		long reconcileElapsedMs = elapsedMs(reconcileStartedAt);
		long assembleStartedAt = System.nanoTime();
		ServiceJourneyDto full =
				detailAssembler.assembleJourneyForCustomer(customerId, head.getServiceJourneyId());
		long assembleElapsedMs = elapsedMs(assembleStartedAt);
		ServiceJourneyReconcileResponse res = new ServiceJourneyReconcileResponse();
		res.setApplied(applied);
		res.setJourney(full);
		// reconcile API는 판정 + 상세 재조립이 모두 포함되어 각각 분리 로그를 남긴다.
		log.info(
				"[perf][reconcile][service] customerId={} userId={} requestedServiceJourneyId={} resolvedServiceJourneyId={} resolveHeadMs={} reconcileMs={} assembleMs={} totalMs={} applied={}",
				customerId,
				userId,
				requestedServiceJourneyId,
				head.getServiceJourneyId(),
				resolveHeadElapsedMs,
				reconcileElapsedMs,
				assembleElapsedMs,
				elapsedMs(totalStartedAt),
				applied);
		return res;
	}

	/** 현재 스텝 체크리스트 수동 반영 — 필수 해제 불가, 전부 체크 시 다음 스텝으로 전진 */
	@Transactional
	public ServiceJourneyGetResponse patchStepChecklist(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyChecklistPatchRequest request) {
		return stepCommandFacade.patchStepChecklist(customerId, userId, stepNo, request);
	}

	/** 현재 스텝 강제 완료 — 사유를 저장하고 체크리스트와 무관하게 다음 스텝으로 전진 */
	@Transactional
	public ServiceJourneyGetResponse patchStepForceComplete(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyForceCompleteRequest request) {
		return stepCommandFacade.patchStepForceComplete(customerId, userId, stepNo, request);
	}

	/** 스텝 예정일 설정·해제 (활성 여정 내 임의 스텝) */
	@Transactional
	public ServiceJourneyGetResponse patchStepScheduledDate(
			Long customerId, int stepNo, ServiceJourneyScheduledDatePatchRequest request) {
		return stepCommandFacade.patchStepScheduledDate(customerId, stepNo, request);
	}

	/** 현재 스텝 메모 저장/삭제 (포커스 아웃 자동 저장) */
	@Transactional
	public ServiceJourneyGetResponse patchStepMemo(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyStepMemoPatchRequest request) {
		return stepCommandFacade.patchStepMemo(customerId, userId, stepNo, request);
	}

	/** 스텝 첨부 업로드 — 해당 스텝 체크리스트 template_item_id 필수, 업로드 후 reconcile */
	@Transactional
	public ServiceJourneyGetResponse postStepAttachment(
			Long customerId,
			Long userId,
			int stepNo,
			Long templateItemId,
			MultipartFile file) {
		return stepCommandFacade.postStepAttachment(
				customerId, userId, stepNo, templateItemId, file);
	}

	/** 스텝 첨부 소프트삭제 + 물리 파일 삭제 후 reconcile */
	@Transactional
	public ServiceJourneyGetResponse deleteStepAttachment(Long customerId, Long attachmentId) {
		return stepCommandFacade.deleteStepAttachment(customerId, attachmentId);
	}

	/**
	 * 동일 앵커 재트래킹 — 기존 활성 여정 소프트삭제 후 신규 행 생성, 스텝·item·첨부 메타 복사(파일 경로 공유) +
	 * reconcile
	 */
	@Transactional
	public ServiceJourneyGetResponse retrackServiceJourney(
			Long customerId, Long userId, ServiceJourneyRetrackRequest request) {
		return retrackUseCase.retrackServiceJourney(customerId, userId, request);
	}

	/** 판매 제품 변경 등 — fromStepNo(기본 8)부터 체크·첨부만 초기화. AUTO 재평가는 GET 경로 reconcile에 맡긴다. */
	@Transactional
	public ServiceJourneyGetResponse restartFromStep(
			Long customerId, Long userId, ServiceJourneyRestartFromStepRequest request) {
		return restartFromStepUseCase.restartFromStep(customerId, userId, request);
	}

	/** 고객 공유 포커스를 저장/해제 — 체험·판매 대표 각각(null이면 해당 축 없음), 둘 다 null이면 행 삭제 */
	@Transactional
	public void putJourneyFocus(Long customerId, Long userId, ServiceJourneyFocusRequest request) {
		focusTransitionUseCase.putJourneyFocus(customerId, userId, request);
	}

	/** 7일 수정창 만료 스텝 — 본부 롤백 요청 생성 */
	@Transactional
	public void createStepRollbackRequest(
			Long customerId,
			Long userId,
			int stepNo,
			ServiceJourneyRollbackRequestCreateRequest request) {
		rollbackUseCase.createRollbackRequest(customerId, userId, stepNo, request);
	}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}
}
