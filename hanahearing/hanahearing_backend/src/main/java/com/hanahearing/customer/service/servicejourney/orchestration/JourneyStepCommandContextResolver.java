package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepEditPolicy;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 스텝 API 공통 선행 검증/조회(헤더·스텝) 전담 */
@Component
@RequiredArgsConstructor
public class JourneyStepCommandContextResolver {

	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyProgressDomainService progressDomainService;
	private final ServiceJourneyStepEditPolicy stepEditPolicy;
	private final ServiceJourneyMapper serviceJourneyMapper;

	/**
	 * 활성 여정 기준으로 스텝 컨텍스트를 로드.
	 * {@code requireEditableForChecklist=true} 이면 현재 스텝·7일 창·본부 언락만 허용.
	 */
	public JourneyStepCommandContext resolve(
			Long customerId, int stepNo, boolean requireEditableForChecklist) {
		progressDomainService.validateStepNoRange(stepNo);
		ServiceJourneyDto head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		progressDomainService.requireExperienceAnchorForStep(head, stepNo);
		Long serviceJourneyId = head.getServiceJourneyId();
		ServiceJourneyStepDto step =
				serviceJourneyMapper.selectJourneyStepForActiveJourney(customerId, serviceJourneyId, stepNo);
		if (step == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		if (requireEditableForChecklist) {
			boolean journeyComplete = head.getCompletedAt() != null;
			if (!stepEditPolicy.canMutateChecklist(
					stepNo, head.getCurrentStepNo(), step, journeyComplete)) {
				throw new CommonException(ExceptionCode.SERVICE_JOURNEY_STEP_EDIT_LOCKED);
			}
		}
		return new JourneyStepCommandContext(head, step, serviceJourneyId, stepNo);
	}
}
