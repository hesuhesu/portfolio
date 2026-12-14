package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistPatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyForceCompleteRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyFocusRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyReconcileRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyReconcileResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRestartFromStepRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestCreateRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyScheduledDatePatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepMemoPatchRequest;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/** 고객 상세 서비스 여정 API */
@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/customer")
@Tag(name = "고객 서비스 여정", description = "고객 서비스 여정 API")
public class CustomerServiceJourneyController {

	private final ServiceJourneyService serviceJourneyService;

	@GetMapping("/{customerId}/service-journey")
	@Operation(summary = "서비스 여정 조회")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> getServiceJourney(
			@PathVariable Long customerId,
			@AuthenticationPrincipal User user) {
		// service-journey 엔드포인트 총 소요시간 추적
		long startedAt = System.nanoTime();
		try {
			return DefaultRes.build(serviceJourneyService.getServiceJourney(customerId));
		} finally {
			log.info(
					"[perf][service-journey][controller] customerId={} userId={} elapsedMs={}",
					customerId,
					user.getUserId(),
					elapsedMs(startedAt));
		}
	}

	@PutMapping("/{customerId}/service-journey/focus")
	@Operation(summary = "서비스 여정 포커스 저장")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> putServiceJourneyFocus(
			@PathVariable Long customerId,
			@RequestBody(required = false) ServiceJourneyFocusRequest request,
			@AuthenticationPrincipal User user) {
		serviceJourneyService.putJourneyFocus(customerId, user.getUserId().longValue(), request);
		return DefaultRes.buildSaveMsg();
	}

	@PostMapping("/{customerId}/service-journey/reconcile")
	@Operation(summary = "서비스 여정 reconcile (도메인·rule_type AUTO 체크)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyReconcileResponse> postServiceJourneyReconcile(
			@PathVariable Long customerId,
			@RequestBody(required = false) ServiceJourneyReconcileRequest request,
			@AuthenticationPrincipal User user) {
		// reconcile 엔드포인트 총 소요시간 추적
		long startedAt = System.nanoTime();
		try {
			return DefaultRes.build(
					serviceJourneyService.reconcileServiceJourney(
							customerId, user.getUserId().longValue(), request));
		} finally {
			log.info(
					"[perf][reconcile][controller] customerId={} userId={} requestedServiceJourneyId={} elapsedMs={}",
					customerId,
					user.getUserId(),
					request != null ? request.getServiceJourneyId() : null,
					elapsedMs(startedAt));
		}
	}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}

	@PostMapping("/{customerId}/service-journey/steps/{stepNo}/rollback-request")
	@Operation(summary = "여정 스텝 본부 롤백 요청 (7일 수정창 만료 후)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> postServiceJourneyStepRollbackRequest(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestBody(required = false) ServiceJourneyRollbackRequestCreateRequest request,
			@AuthenticationPrincipal User user) {
		serviceJourneyService.createStepRollbackRequest(
				customerId, user.getUserId().longValue(), stepNo, request);
		return DefaultRes.buildSaveMsg();
	}

	@PatchMapping("/{customerId}/service-journey/steps/{stepNo}/checklist")
	@Operation(summary = "서비스 여정 스텝 체크리스트 수정 (현재·7일 창·본부 언락)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> patchServiceJourneyStepChecklist(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestBody ServiceJourneyChecklistPatchRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.patchStepChecklist(
						customerId, user.getUserId().longValue(), stepNo, request));
	}

	@PatchMapping("/{customerId}/service-journey/steps/{stepNo}/scheduled-date")
	@Operation(summary = "서비스 여정 스텝 예정일 설정·해제")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> patchServiceJourneyStepScheduledDate(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestBody ServiceJourneyScheduledDatePatchRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.patchStepScheduledDate(customerId, stepNo, request));
	}

	@PatchMapping("/{customerId}/service-journey/steps/{stepNo}/memo")
	@Operation(summary = "서비스 여정 스텝 메모 저장")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> patchServiceJourneyStepMemo(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestBody ServiceJourneyStepMemoPatchRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.patchStepMemo(
						customerId, user.getUserId().longValue(), stepNo, request));
	}

	@PatchMapping("/{customerId}/service-journey/steps/{stepNo}/force-complete")
	@Operation(summary = "서비스 여정 스텝 강제 완료 처리")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> patchServiceJourneyStepForceComplete(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestBody ServiceJourneyForceCompleteRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.patchStepForceComplete(
						customerId, user.getUserId().longValue(), stepNo, request));
	}

	@PostMapping(
			value = "/{customerId}/service-journey/steps/{stepNo}/attachments",
			consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "서비스 여정 스텝 첨부 업로드 (templateItemId 필수)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> postServiceJourneyStepAttachment(
			@PathVariable Long customerId,
			@PathVariable int stepNo,
			@RequestParam Long templateItemId,
			@RequestPart("file") MultipartFile file,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.postStepAttachment(
						customerId, user.getUserId().longValue(), stepNo, templateItemId, file));
	}

	@DeleteMapping("/{customerId}/service-journey/attachments/{attachmentId}")
	@Operation(summary = "서비스 여정 스텝 첨부 삭제(소프트)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> deleteServiceJourneyAttachment(
			@PathVariable Long customerId,
			@PathVariable Long attachmentId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(serviceJourneyService.deleteStepAttachment(customerId, attachmentId));
	}

	@PostMapping("/{customerId}/service-journey/retrack")
	@Operation(summary = "서비스 여정 재트래킹 — 신규 행 + 이전 활성 행에서 복사")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> postServiceJourneyRetrack(
			@PathVariable Long customerId,
			@RequestBody(required = false) ServiceJourneyRetrackRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.retrackServiceJourney(
						customerId, user.getUserId().longValue(), request));
	}

	@PostMapping("/{customerId}/service-journey/restart-from-step")
	@Operation(summary = "서비스 여정 구간 재시작 — fromStepNo(기본 8)부터 체크·첨부 초기화")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<ServiceJourneyGetResponse> postServiceJourneyRestartFromStep(
			@PathVariable Long customerId,
			@RequestBody(required = false) ServiceJourneyRestartFromStepRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(
				serviceJourneyService.restartFromStep(
						customerId, user.getUserId().longValue(), request));
	}
}
