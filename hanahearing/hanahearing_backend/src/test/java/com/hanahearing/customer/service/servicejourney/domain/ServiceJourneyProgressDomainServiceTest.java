package com.hanahearing.customer.service.servicejourney.domain;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepPolicy;
import com.hanahearing.exception.CommonException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

/** ServiceJourneyProgressDomainService 진행 규칙 단위 테스트 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyProgressDomainService 테스트")
class ServiceJourneyProgressDomainServiceTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@Spy
	private ServiceJourneyStepPolicy stepPolicy = new ServiceJourneyStepPolicy();

	@InjectMocks
	private ServiceJourneyProgressDomainService progressDomainService;

	@Test
	@DisplayName("스텝 범위가 1~12를 벗어나면 INVALID_REQUEST")
	void validateStepNoRange_outOfRange_throwInvalidRequest() {
		assertThrows(CommonException.class, () -> progressDomainService.validateStepNoRange(0));
		assertThrows(CommonException.class, () -> progressDomainService.validateStepNoRange(13));
	}

	@Test
	@DisplayName("앵커 필수 해제 — 스텝6·7·8 모두 체험/판매 없어도 통과")
	void requireExperienceAnchorForStep_noAnchorRequired_pass() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setSaleId(null);
		head.setExperienceId(null);

		progressDomainService.requireExperienceAnchorForStep(head, 6);
		progressDomainService.requireExperienceAnchorForStep(head, 7);
		progressDomainService.requireExperienceAnchorForStep(head, 8);
	}

	@Test
	@DisplayName("체크리스트 완료 시 다음 스텝 전진 + 스텝9·10·11·12 예정일 시드")
	void applyChecklistStepResult_whenStep8Completed_advanceAndSeedStep9() {
		ServiceJourneyStepDto step9 = new ServiceJourneyStepDto();
		step9.setJourneyStepId(900L);
		ServiceJourneyStepDto step10 = new ServiceJourneyStepDto();
		step10.setJourneyStepId(901L);
		ServiceJourneyStepDto step11 = new ServiceJourneyStepDto();
		step11.setJourneyStepId(902L);
		ServiceJourneyStepDto step12 = new ServiceJourneyStepDto();
		step12.setJourneyStepId(903L);
		when(serviceJourneyMapper.selectJourneyStepForActiveJourney(10L, 100L, 9)).thenReturn(step9);
		when(serviceJourneyMapper.selectJourneyStepForActiveJourney(10L, 100L, 10)).thenReturn(step10);
		when(serviceJourneyMapper.selectJourneyStepForActiveJourney(10L, 100L, 11)).thenReturn(step11);
		when(serviceJourneyMapper.selectJourneyStepForActiveJourney(10L, 100L, 12)).thenReturn(step12);

		progressDomainService.applyChecklistStepResult(10L, 100L, 800L, 8, 0, 8);

		verify(serviceJourneyMapper).updateJourneyStepForceCompleteReason(800L, null);
		verify(serviceJourneyMapper).updateJourneyStepCompletedAt(eq(800L), any());
		verify(serviceJourneyMapper).updateJourneyStepHqEditUnlockedAt(800L, null);
		verify(serviceJourneyMapper).updateServiceJourneyCurrentStepNo(100L, 9);
		verify(serviceJourneyMapper).updateJourneyStepStartedAtIfNull(eq(100L), eq(9), any());
		verify(serviceJourneyMapper).updateJourneyStepScheduledDate(eq(900L), any());
		verify(serviceJourneyMapper).updateJourneyStepScheduledDate(eq(901L), any());
		verify(serviceJourneyMapper).updateJourneyStepScheduledDate(eq(902L), any());
		verify(serviceJourneyMapper).updateJourneyStepScheduledDate(eq(903L), any());
	}

	@Test
	@DisplayName("현재 스텝 미완료 시 완료시각은 해제되고 헤더 완료는 유지")
	void applyChecklistStepResult_whenUncheckedExists_clearCompletedAtOnly() {
		progressDomainService.applyChecklistStepResult(10L, 100L, 200L, 4, 2, 4);

		verify(serviceJourneyMapper).updateJourneyStepForceCompleteReason(200L, null);
		verify(serviceJourneyMapper).updateJourneyStepCompletedAt(200L, null);
		verify(serviceJourneyMapper, never()).updateServiceJourneyCurrentStepNo(eq(100L), eq(5));
		verify(serviceJourneyMapper, never()).updateServiceJourneyHeaderCompletedAt(eq(100L), any());
	}

	@Test
	@DisplayName("과거 스텝 재수정 중 체크 해제 시 completed_at을 유지해 7일 창을 보존한다")
	void applyChecklistStepResult_pastStepUnchecked_keepsCompletedAt() {
		progressDomainService.applyChecklistStepResult(10L, 100L, 200L, 4, 2, 8);

		verify(serviceJourneyMapper).updateJourneyStepForceCompleteReason(200L, null);
		verify(serviceJourneyMapper, never()).updateJourneyStepCompletedAt(eq(200L), any());
		verify(serviceJourneyMapper, never()).updateServiceJourneyCurrentStepNo(eq(100L), anyInt());
		verify(serviceJourneyMapper, never()).updateServiceJourneyHeaderCompletedAt(eq(100L), any());
	}
}
