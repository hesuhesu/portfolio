package com.hanahearing.customer.service.callai.support;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.List;
import org.junit.jupiter.api.Test;

class CallAiReviewGuardsTest {

	@Test
	void resolvePendingListFranchiseIds_filtersToRequestedFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(10, 20));
		assertThat(CallAiReviewGuards.resolvePendingListFranchiseIds(user, 10))
				.containsExactly(10);
	}

	@Test
	void resolvePendingListFranchiseIds_allSentinel_returnsConcreteUserFranchises() {
		User user = new User();
		user.setFranchiseIds(List.of(4, 8, 9999));
		assertThat(CallAiReviewGuards.resolvePendingListFranchiseIds(user, -1))
				.containsExactly(4, 8);
	}

	@Test
	void resolvePendingListFranchiseIds_deniesUnauthorizedFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(10));
		assertThatThrownBy(() -> CallAiReviewGuards.resolvePendingListFranchiseIds(user, 99))
				.isInstanceOf(CommonException.class)
				.extracting(e -> ((CommonException) e).getCode())
				.isEqualTo(ExceptionCode.INVALID_AUTHORIZATION.getCode());
	}

	@Test
	void assertUserHasFranchiseAccess_allowsMatchingFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(10, 20));
		CallAiReviewGuards.assertUserHasFranchiseAccess(user, 10L);
	}

	@Test
	void assertUserHasFranchiseAccess_allowsWhenJwtHas9999() {
		User user = new User();
		user.setFranchiseIds(List.of(9999));
		CallAiReviewGuards.assertUserHasFranchiseAccess(user, 4L);
	}

	@Test
	void assertUserHasFranchiseAccess_deniesMissingFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(10));
		assertThatThrownBy(() -> CallAiReviewGuards.assertUserHasFranchiseAccess(user, 99L))
				.isInstanceOf(CommonException.class)
				.extracting(e -> ((CommonException) e).getCode())
				.isEqualTo(ExceptionCode.NOT_FOUND_ENTITY.getCode());
	}

	@Test
	void assertConfirmableReviewStatus_allowsPendingReview() {
		CallAiReviewGuards.assertConfirmableReviewStatus(CallAiClassificationStatus.PENDING_REVIEW);
	}

	@Test
	void assertConfirmableReviewStatus_rejectsConfirmed() {
		assertThatThrownBy(
				() -> CallAiReviewGuards.assertConfirmableReviewStatus(CallAiClassificationStatus.CONFIRMED))
				.isInstanceOf(CommonException.class)
				.extracting(e -> ((CommonException) e).getCode())
				.isEqualTo(ExceptionCode.INVALID_REQUEST.getCode());
	}

	@Test
	void isReviewFullyResolved_whenBothSidesDone() {
		ResultRow row = ResultRow.builder()
				.isReservation(1)
				.isConsultation(1)
				.confirmedReserveId(1L)
				.confirmedConsultationId(2L)
				.build();
		assertThat(CallAiReviewGuards.isReviewFullyResolved(row)).isTrue();
	}

	@Test
	void isReviewFullyResolved_whenReservationStillPending() {
		ResultRow row = ResultRow.builder()
				.isReservation(1)
				.isConsultation(0)
				.confirmedReserveId(null)
				.build();
		assertThat(CallAiReviewGuards.isReviewFullyResolved(row)).isFalse();
	}
}
