package com.hanahearing.customer.service.callai.application;

import com.hanahearing.consultation.service.ConsultationService;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingDetailResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingListItemResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingRejectRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.application.CallAiCustomerResolutionService.ResolvedCustomer;
import com.hanahearing.customer.service.callai.assembler.CallAiConfirmAssembler;
import com.hanahearing.customer.service.callai.assembler.CallAiDraftAssembler;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsConfirmAppender;
import com.hanahearing.customer.service.callai.support.CallAiCandidateCustomerFinder;
import com.hanahearing.customer.service.callai.support.CallAiResultFlags;
import com.hanahearing.customer.service.callai.support.CallAiReviewGuards;
import com.hanahearing.customer.service.callai.support.CallAiTranscriptTextLoader;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.reserve.service.ReserveService;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** pending 조회와 confirm/reject 검토 흐름을 담당한다. */
@Service
@RequiredArgsConstructor
public class CallAiPendingReviewService {

	private final CallAiClassificationMapper mapper;
	private final CallAiDraftAssembler draftAssembler;
	private final CallAiConfirmAssembler confirmAssembler;
	private final ReserveService reserveService;
	private final ConsultationService consultationService;
	private final CallAiTranscriptTextLoader transcriptTextLoader;
	private final CallAiCandidateCustomerFinder candidateCustomerFinder;
	private final CallAiCustomerResolutionService customerResolutionService;
	private final CallAiGoogleSheetsConfirmAppender googleSheetsConfirmAppender;

	/** 로그인 사용자 가맹 권한·요청 franchiseId(헤더 atom)에 맞춰 pending 목록을 조회한다. */
	@Transactional(readOnly = true)
	public List<PendingListItemResponse> getPendingList(User user, Integer franchiseId) {
		List<Integer> filterIds = CallAiReviewGuards.resolvePendingListFranchiseIds(user, franchiseId);
		if (filterIds.isEmpty()) {
			return Collections.emptyList();
		}
		return mapper.selectPendingList(filterIds);
	}

	/** pending 상세를 조회한다(요청이 사용자 가맹점 소속일 때만). */
	@Transactional(readOnly = true)
	public PendingDetailResponse getPendingDetail(Long requestId, User user) {
		LoadedPending pending = loadPendingForUser(requestId, user);
		String transcriptText = transcriptTextLoader.readForPendingDetail(pending.request());
		return draftAssembler.buildPendingDetail(pending.request(), pending.result(),
				candidateCustomerFinder.findCandidates(pending.request()), transcriptText);
	}

	/** pending 검토를 확정하고 실제 reserve/consultation 을 저장한다. */
	@Transactional
	public PendingConfirmResponse confirm(Long requestId, PendingConfirmRequest payload, User user) {
		LoadedPending pending = loadPendingForUser(requestId, user);
		RequestRow request = pending.request();
		ResultRow result = pending.result();
		CallAiReviewGuards.assertConfirmableReviewStatus(request.getReviewStatus());
		ResolvedCustomer resolvedCustomer = customerResolutionService.resolveForConfirm(request, payload, user);
		request = customerResolutionService.syncResolvedCustomerIfNeeded(requestId, request, resolvedCustomer);

		boolean saveReservation = Boolean.TRUE.equals(payload.getSaveReservation());
		boolean saveConsultation = Boolean.TRUE.equals(payload.getSaveConsultation());
		CallAiReviewGuards.assertAnySaveRequested(saveReservation, saveConsultation);

		boolean needsReservation = CallAiResultFlags.isYes(result.getIsReservation());
		boolean needsConsultation = CallAiResultFlags.isYes(result.getIsConsultation());

		Long mergedReserveId = result.getConfirmedReserveId();
		Long mergedConsultationId = result.getConfirmedConsultationId();

		if (saveReservation) {
			if (mergedReserveId == null) {
				mergedReserveId = reserveService
						.insertReserve(confirmAssembler.buildInsertReserveReq(request, payload, user));
			}
		}
		if (saveConsultation) {
			if (mergedConsultationId == null) {
				mergedConsultationId = consultationService.insertConsultation(
						confirmAssembler.buildInsertConsultationReq(request, payload, user), null, null);
			}
		}

		boolean fullyDone = (!needsReservation || mergedReserveId != null)
				&& (!needsConsultation || mergedConsultationId != null);

		if (fullyDone) {
			mapper.updateResultConfirmed(requestId, mergedReserveId, mergedConsultationId);
			mapper.updateRequestConfirmed(requestId);
		} else {
			mapper.updateResultConfirmedIdsOnly(requestId, mergedReserveId, mergedConsultationId);
		}

		mapper.updateRecordingFileLinksByRequestId(requestId, mergedReserveId, mergedConsultationId);
		mapper.updateTranscriptFileLinksByRequestId(requestId, mergedReserveId, mergedConsultationId);

		result = mapper.selectResultByRequestId(requestId);
		boolean googleSheetUpdated = googleSheetsConfirmAppender.tryUpdateOnConfirm(
				saveReservation, needsReservation, request, result, resolvedCustomer, user);

		return PendingConfirmResponse.builder()
				.requestId(requestId)
				.reserveId(saveReservation ? mergedReserveId : null)
				.consultationId(saveConsultation ? mergedConsultationId : null)
				.reviewStatus(fullyDone ? CallAiClassificationStatus.CONFIRMED
						: CallAiClassificationStatus.PENDING_REVIEW)
				.googleSheetUpdated(googleSheetUpdated)
				.googleSheetRowNumber(result.getGoogleSheetRowNumber())
				.build();
	}

	/** pending 검토를 거절한다 — confirm 과 같이 예약/상담 중 요청된 쪽만 처리한다. */
	@Transactional
	public void reject(Long requestId, PendingRejectRequest payload, User user) {
		LoadedPending pending = loadPendingForUser(requestId, user);
		RequestRow request = pending.request();
		ResultRow result = pending.result();
		CallAiReviewGuards.assertConfirmableReviewStatus(request.getReviewStatus());

		boolean rejectReservation = payload != null
				&& Boolean.TRUE.equals(payload.getRejectReservation());
		boolean rejectConsultation = payload != null
				&& Boolean.TRUE.equals(payload.getRejectConsultation());
		CallAiReviewGuards.assertAnyRejectRequested(rejectReservation, rejectConsultation);

		String reason = payload == null ? null : payload.getReason();
		if (rejectReservation) {
			CallAiReviewGuards.assertRejectableReservationSide(result);
			mapper.updateResultDismissReservationSide(requestId, reason);
		}
		if (rejectConsultation) {
			CallAiReviewGuards.assertRejectableConsultationSide(result);
			mapper.updateResultDismissConsultationSide(requestId, reason);
		}

		result = mapper.selectResultByRequestId(requestId);
		if (CallAiReviewGuards.isReviewFullyResolved(result)) {
			boolean anyConfirmed = result.getConfirmedReserveId() != null
					|| result.getConfirmedConsultationId() != null;
			if (anyConfirmed) {
				mapper.updateResultConfirmed(requestId, result.getConfirmedReserveId(),
						result.getConfirmedConsultationId());
				mapper.updateRequestConfirmed(requestId);
			} else {
				mapper.updateResultRejected(requestId, reason);
				mapper.updateRequestRejected(requestId);
			}
		}
	}

	private LoadedPending loadPendingForUser(Long requestId, User user) {
		RequestRow request = mapper.selectRequestById(requestId);
		if (request == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		CallAiReviewGuards.assertUserHasFranchiseAccess(user, request.getFranchiseId());
		ResultRow result = mapper.selectResultByRequestId(requestId);
		if (result == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		return new LoadedPending(request, result);
	}

	private record LoadedPending(RequestRow request, ResultRow result) {
	}
}
