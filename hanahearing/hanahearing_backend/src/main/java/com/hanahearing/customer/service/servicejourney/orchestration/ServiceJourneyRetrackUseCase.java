package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyHistoryCopyService;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** 동일 앵커 retrack(신규 여정 생성 + 이력 deep copy + reconcile) 전담 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyRetrackUseCase {

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;
	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyDetailAssembler detailAssembler;
	private final ServiceJourneyHistoryCopyService historyCopyService;

	public ServiceJourneyGetResponse retrackServiceJourney(
			Long customerId, Long userId, ServiceJourneyRetrackRequest request) {
		log.debug("service_journey retrack customerId={} userId={}", customerId, userId);
		ServiceJourneyDto old = serviceJourneyHeadResolver.resolveHeadForRetrack(customerId, request);
		if (old == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		Long oldId = old.getServiceJourneyId();
		int currentStep = old.getCurrentStepNo() != null ? old.getCurrentStepNo() : 1;

		serviceJourneyMapper.softDeleteServiceJourney(oldId, customerId);
		serviceJourneyMapper.insertServiceJourneyRetrack(
				customerId,
				old.getSaleId(),
				old.getExperienceId(),
				currentStep,
				old.getCompletedAt());

		Long newId =
				serviceJourneyMapper.selectLatestActiveJourneyIdByAnchor(
						customerId, old.getSaleId(), old.getExperienceId());
		if (newId == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		historyCopyService.copyJourneyDeep(oldId, newId);
		serviceJourneyReconcileService.reconcileJourney(customerId, newId);
		return detailAssembler.buildGetResponse(customerId, newId);
	}
}
