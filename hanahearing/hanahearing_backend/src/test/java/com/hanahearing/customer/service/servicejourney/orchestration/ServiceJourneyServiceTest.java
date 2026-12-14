package com.hanahearing.customer.service.servicejourney.orchestration;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRestartFromStepRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** ServiceJourneyService의 retrack 플로우 회귀 테스트 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyService 테스트")
class ServiceJourneyServiceTest {

	@Mock
	private ServiceJourneyReconcileService serviceJourneyReconcileService;

	@Mock
	private ServiceJourneyHeadResolver serviceJourneyHeadResolver;

	@Mock
	private ServiceJourneyDetailAssembler detailAssembler;

	@Mock
	private ServiceJourneyRetrackUseCase retrackUseCase;

	@Mock
	private ServiceJourneyStepCommandFacade stepCommandFacade;

	@Mock
	private ServiceJourneyFocusTransitionUseCase focusTransitionUseCase;

	@Mock
	private ServiceJourneyRestartFromStepUseCase restartFromStepUseCase;

	@InjectMocks
	private ServiceJourneyService serviceJourneyService;

	@Test
	@DisplayName("retrack는 전용 유스케이스로 위임한다")
	void retrackServiceJourney_delegateToUseCase() {
		ServiceJourneyRetrackRequest request = new ServiceJourneyRetrackRequest();
		ServiceJourneyGetResponse expected = new ServiceJourneyGetResponse();
		when(retrackUseCase.retrackServiceJourney(1L, 2L, request)).thenReturn(expected);

		ServiceJourneyGetResponse actual = serviceJourneyService.retrackServiceJourney(1L, 2L, request);

		verify(retrackUseCase).retrackServiceJourney(1L, 2L, request);
		assertSame(expected, actual);
	}

	@Test
	@DisplayName("restartFromStep는 전용 유스케이스로 위임한다")
	void restartFromStep_delegateToUseCase() {
		ServiceJourneyRestartFromStepRequest request = new ServiceJourneyRestartFromStepRequest();
		request.setFromStepNo(8);
		ServiceJourneyGetResponse expected = new ServiceJourneyGetResponse();
		when(restartFromStepUseCase.restartFromStep(1L, 2L, request)).thenReturn(expected);

		ServiceJourneyGetResponse actual =
				serviceJourneyService.restartFromStep(1L, 2L, request);

		verify(restartFromStepUseCase).restartFromStep(1L, 2L, request);
		assertSame(expected, actual);
	}
}
