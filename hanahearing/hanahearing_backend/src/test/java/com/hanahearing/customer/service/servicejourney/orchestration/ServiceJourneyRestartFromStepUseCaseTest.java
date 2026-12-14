package com.hanahearing.customer.service.servicejourney.orchestration;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRestartFromStepRequest;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyHistoryCopyService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepPolicy;
import com.hanahearing.exception.CommonException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * restart-from-step은 구간 초기화와 current_step 재계산만 한다.
 * AUTO 재평가는 이 유스케이스 응답에 포함되지 않는다(프론트 GET 훅의 reconcile이 담당).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyRestartFromStepUseCase 테스트")
class ServiceJourneyRestartFromStepUseCaseTest {

	@Mock
	private ServiceJourneyHeadResolver serviceJourneyHeadResolver;

	@Mock
	private ServiceJourneyHistoryCopyService historyCopyService;

	@Mock
	private ServiceJourneyProgressDomainService progressDomainService;

	@Mock
	private ServiceJourneyDetailAssembler detailAssembler;

	@Spy
	private ServiceJourneyStepPolicy stepPolicy = new ServiceJourneyStepPolicy();

	@InjectMocks
	private ServiceJourneyRestartFromStepUseCase restartFromStepUseCase;

	@Test
	@DisplayName("기본 fromStepNo=8이면 8~12 reset + rebuild만 하고 AUTO 재체크는 하지 않는다")
	void restartFromStep_wipeOnly_doesNotReconcile() {
		ServiceJourneyRestartFromStepRequest request = new ServiceJourneyRestartFromStepRequest();
		request.setFromStepNo(8);

		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(10L);
		head.setSaleId(200L);
		head.setExperienceId(300L);
		when(serviceJourneyHeadResolver.resolveActiveJourneyHead(1L)).thenReturn(head);

		ServiceJourneyGetResponse expected = new ServiceJourneyGetResponse();
		when(detailAssembler.buildGetResponse(1L, 10L)).thenReturn(expected);

		ServiceJourneyGetResponse actual = restartFromStepUseCase.restartFromStep(1L, 2L, request);

		verify(progressDomainService).validateStepNoRange(8);
		verify(historyCopyService).resetStepRange(10L, 8, 12, 200L, 300L);
		verify(progressDomainService).rebuildJourneyProgress(10L, 200L, 300L);
		verify(detailAssembler).buildGetResponse(1L, 10L);
		assertSame(expected, actual);
	}

	@Test
	@DisplayName("요청이 없으면 fromStepNo 기본값 8로 초기화한다")
	void restartFromStep_nullRequest_defaultsToStep8() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(10L);
		head.setSaleId(200L);
		head.setExperienceId(300L);
		when(serviceJourneyHeadResolver.resolveActiveJourneyHead(1L)).thenReturn(head);
		when(detailAssembler.buildGetResponse(1L, 10L)).thenReturn(new ServiceJourneyGetResponse());

		restartFromStepUseCase.restartFromStep(1L, 2L, null);

		verify(progressDomainService).validateStepNoRange(8);
		verify(historyCopyService).resetStepRange(10L, 8, 12, 200L, 300L);
		verify(progressDomainService).rebuildJourneyProgress(10L, 200L, 300L);
	}

	@Test
	@DisplayName("활성 여정이 없으면 초기화·진행재계산을 하지 않는다")
	void restartFromStep_missingHead_throwsNotFound() {
		when(serviceJourneyHeadResolver.resolveActiveJourneyHead(1L)).thenReturn(null);

		ServiceJourneyRestartFromStepRequest request = new ServiceJourneyRestartFromStepRequest();
		request.setFromStepNo(8);

		assertThrows(
				CommonException.class,
				() -> restartFromStepUseCase.restartFromStep(1L, 2L, request));

		verify(historyCopyService, never())
				.resetStepRange(anyLong(), anyInt(), anyInt(), anyLong(), anyLong());
		verify(progressDomainService, never()).rebuildJourneyProgress(anyLong(), anyLong(), anyLong());
		verifyNoInteractions(detailAssembler);
	}
}
