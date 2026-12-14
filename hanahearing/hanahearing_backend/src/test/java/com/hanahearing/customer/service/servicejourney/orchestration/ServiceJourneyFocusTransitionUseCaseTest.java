package com.hanahearing.customer.service.servicejourney.orchestration;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyFocusRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.exception.CommonException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** 포커스 upsert만 — 아카이브/스텝 복원 없음 (COMMON 통합) */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyFocusTransitionUseCase 테스트")
class ServiceJourneyFocusTransitionUseCaseTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@InjectMocks
	private ServiceJourneyFocusTransitionUseCase focusTransitionUseCase;

	@Test
	@DisplayName("sale만 설정해도 포커스 upsert만 하고 아카이브·스텝 복원은 하지 않는다")
	void putJourneyFocus_saleOnly_upsertFocusOnly() {
		ServiceJourneyFocusRequest request = new ServiceJourneyFocusRequest();
		request.setSaleId(99L);
		request.setExperienceId(null);

		when(serviceJourneyMapper.existsSaleForCustomer(1L, 99L)).thenReturn(1);

		focusTransitionUseCase.putJourneyFocus(1L, 2L, request);

		verify(serviceJourneyMapper).upsertCustomerJourneyFocus(1L, null, 99L, 2L);
		verify(serviceJourneyMapper, never())
				.insertServiceJourneyArchive(anyLong(), anyLong(), anyLong(), any(), any());
		verify(serviceJourneyMapper, never())
				.selectLatestJourneyHistoryByAnchors(anyLong(), anyLong(), anyLong());
	}

	@Test
	@DisplayName("타 고객 saleId면 INVALID_AUTHORIZATION")
	void putJourneyFocus_saleNotOwned_throwInvalidAuthorization() {
		ServiceJourneyFocusRequest request = new ServiceJourneyFocusRequest();
		request.setSaleId(99L);

		when(serviceJourneyMapper.existsSaleForCustomer(1L, 99L)).thenReturn(0);

		assertThrows(
				CommonException.class,
				() -> focusTransitionUseCase.putJourneyFocus(1L, 2L, request));
	}

	@Test
	@DisplayName("둘 다 null이면 포커스 행 삭제")
	void putJourneyFocus_bothNull_deletesFocus() {
		ServiceJourneyFocusRequest request = new ServiceJourneyFocusRequest();
		request.setSaleId(null);
		request.setExperienceId(null);

		focusTransitionUseCase.putJourneyFocus(1L, 2L, request);

		verify(serviceJourneyMapper).deleteCustomerJourneyFocus(1L);
		verify(serviceJourneyMapper, never())
				.upsertCustomerJourneyFocus(anyLong(), anyLong(), anyLong(), anyLong());
	}

	@Test
	@DisplayName("request null이면 포커스 행 삭제")
	void putJourneyFocus_nullRequest_deletesFocus() {
		focusTransitionUseCase.putJourneyFocus(1L, 2L, null);

		verify(serviceJourneyMapper).deleteCustomerJourneyFocus(1L);
	}
}
