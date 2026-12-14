package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRestartFromStepRequest;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyHistoryCopyService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepPolicy;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * 판매 제품 변경·헤더 초기화 시 지정 스텝부터 체크리스트·첨부를 지우고 진행 상태만 재계산한다.
 * AUTO 재평가(OTP/K-APHAB/예약 등)는 이 API에서 하지 않는다. 프론트 GET 훅이 POST reconcile 후 조회한다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyRestartFromStepUseCase {

	private static final int DEFAULT_FROM_STEP = 8;

	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyHistoryCopyService historyCopyService;
	private final ServiceJourneyProgressDomainService progressDomainService;
	private final ServiceJourneyDetailAssembler detailAssembler;
	private final ServiceJourneyStepPolicy stepPolicy;

	public ServiceJourneyGetResponse restartFromStep(
			Long customerId, Long userId, ServiceJourneyRestartFromStepRequest request) {
		int fromStepNo =
				request != null && request.getFromStepNo() != null
						? request.getFromStepNo()
						: DEFAULT_FROM_STEP;
		progressDomainService.validateStepNoRange(fromStepNo);
		log.info(
				"service_journey restartFromStep wipe-only customerId={} userId={} fromStepNo={}",
				customerId,
				userId,
				fromStepNo);

		ServiceJourneyDto head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		if (head == null || head.getServiceJourneyId() == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		Long journeyId = head.getServiceJourneyId();
		// 지정 스텝~마지막 스텝의 체크·첨부·완료시각만 초기화한다. AUTO 재체크는 호출하지 않는다.
		historyCopyService.resetStepRange(
				journeyId,
				fromStepNo,
				stepPolicy.totalJourneySteps(),
				head.getSaleId(),
				head.getExperienceId());
		// current_step_no를 남은 체크 상태에 맞게 되돌린다(보통 착용 스텝).
		progressDomainService.rebuildJourneyProgress(
				journeyId, head.getSaleId(), head.getExperienceId());
		return detailAssembler.buildGetResponse(customerId, journeyId);
	}
}
