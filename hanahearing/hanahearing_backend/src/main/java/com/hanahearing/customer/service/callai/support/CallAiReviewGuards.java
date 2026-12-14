package com.hanahearing.customer.service.callai.support;

import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

/** pending 검토 confirm/reject 전제 조건·가맹점 권한 검사 */
public final class CallAiReviewGuards {

	private CallAiReviewGuards() {
	}

	/** pending 목록 조회용 — 요청 franchiseId(전체·본부 sentinel 포함)를 JWT 가맹 집합으로 해석한다. */
	public static List<Integer> resolvePendingListFranchiseIds(User user, Integer requestedFranchiseId) {
		if (user == null || user.getFranchiseIds() == null || user.getFranchiseIds().isEmpty()) {
			return Collections.emptyList();
		}
		List<Integer> userFranchiseIds = user.getFranchiseIds();
		if (UserFranchiseAccess.isAllFranchiseFilter(requestedFranchiseId)) {
			return userFranchiseIds.stream()
					.filter(UserFranchiseAccess::isConcreteFranchiseId)
					.collect(Collectors.toList());
		}
		if (!UserFranchiseAccess.canAccessFranchise(user, requestedFranchiseId)) {
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		return List.of(requestedFranchiseId);
	}

	/** JWT·본부 role 기준 요청 가맹점 접근 가능 여부 */
	public static void assertUserHasFranchiseAccess(User user, Long franchiseId) {
		if (franchiseId == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		if (!UserFranchiseAccess.canAccessFranchise(user, franchiseId)) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
	}

	/** 확정/거절 가능한 상태가 아니면 차단 */
	public static void assertConfirmableReviewStatus(String reviewStatus) {
		if (!List.of(CallAiClassificationStatus.PENDING_REVIEW,
				CallAiClassificationStatus.WAITING_CUSTOMER_RESOLUTION)
				.contains(reviewStatus)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/** 확정 API는 예약/상담 중 최소 하나 저장 */
	public static void assertAnySaveRequested(boolean saveReservation, boolean saveConsultation) {
		if (!saveReservation && !saveConsultation) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/** 거절 API는 예약/상담 중 최소 한쪽 지정 */
	public static void assertAnyRejectRequested(boolean rejectReservation, boolean rejectConsultation) {
		if (!rejectReservation && !rejectConsultation) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	public static void assertRejectableReservationSide(ResultRow result) {
		if (!CallAiResultFlags.isYes(result.getIsReservation())
				|| result.getConfirmedReserveId() != null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	public static void assertRejectableConsultationSide(ResultRow result) {
		if (!CallAiResultFlags.isYes(result.getIsConsultation())
				|| result.getConfirmedConsultationId() != null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/** 예약·상담 각각 확정 또는 거절 처리되어 pending이 남지 않았는지 */
	public static boolean isReviewFullyResolved(ResultRow result) {
		boolean reservationPending = CallAiResultFlags.isYes(result.getIsReservation())
				&& result.getConfirmedReserveId() == null;
		boolean consultationPending = CallAiResultFlags.isYes(result.getIsConsultation())
				&& result.getConfirmedConsultationId() == null;
		return !reservationPending && !consultationPending;
	}
}
