package com.hanahearing.customer.service.servicejourney.orchestration;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyHistoryCopyService;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** ServiceJourneyRetrackUseCase retrack 핵심 흐름 테스트 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyRetrackUseCase 테스트")
class ServiceJourneyRetrackUseCaseTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@Mock
	private ServiceJourneyReconcileService serviceJourneyReconcileService;

	@Mock
	private ServiceJourneyHeadResolver serviceJourneyHeadResolver;

	@Mock
	private ServiceJourneyDetailAssembler detailAssembler;

	@Mock
	private ServiceJourneyHistoryCopyService historyCopyService;

	@InjectMocks
	private ServiceJourneyRetrackUseCase retrackUseCase;

	@Test
	@DisplayName("retrack는 신규 여정 생성 후 deep copy + reconcile + 응답 조립을 수행한다")
	void retrackServiceJourney_copyAndReconcile_thenReturnResponse() {
		ServiceJourneyRetrackRequest request = new ServiceJourneyRetrackRequest();
		ServiceJourneyDto old = new ServiceJourneyDto();
		old.setServiceJourneyId(100L);
		old.setSaleId(200L);
		old.setExperienceId(300L);
		old.setCurrentStepNo(6);
		when(serviceJourneyHeadResolver.resolveHeadForRetrack(1L, request)).thenReturn(old);
		when(serviceJourneyMapper.selectLatestActiveJourneyIdByAnchor(1L, 200L, 300L)).thenReturn(101L);

		ServiceJourneyGetResponse expected = new ServiceJourneyGetResponse();
		when(detailAssembler.buildGetResponse(1L, 101L)).thenReturn(expected);

		ServiceJourneyGetResponse actual = retrackUseCase.retrackServiceJourney(1L, 2L, request);

		verify(serviceJourneyMapper).softDeleteServiceJourney(100L, 1L);
		verify(serviceJourneyMapper).insertServiceJourneyRetrack(1L, 200L, 300L, 6, null);
		verify(historyCopyService).copyJourneyDeep(100L, 101L);
		verify(serviceJourneyReconcileService).reconcileJourney(1L, 101L);
		assertSame(expected, actual);
	}
}
