package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyReconcileRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRetrackRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Component;

/**
 * “지금 이 고객의 활성 service_journey 헤더가 무엇인가”만 결정. 스텝·아이템 적재는
 * {@link ServiceJourneyService} 쪽 책임.
 */
@Component
@RequiredArgsConstructor
public class ServiceJourneyHeadResolver {

	/** DB insert·스텝 시드용 — journey_step 은 COMMON 고정 */
	private static final String CONTEXT_COMMON = "COMMON";

	private final ServiceJourneyMapper serviceJourneyMapper;

	/** GET·PATCH 등에서 쓰는 기본 헤더: 고객별 활성 1건. 없으면 초기 생성(COMMON 시작). */
	public ServiceJourneyDto resolveActiveJourneyHead(Long customerId) {
		ServiceJourneyDto journey = serviceJourneyMapper.selectLatestActiveJourneyByCustomer(customerId);
		if (journey == null) {
			return createInitialJourneyWithDefaults(customerId);
		}
		// 과거 설계로 활성 행이 여러 건일 수 있어 최신 1건만 유지
		serviceJourneyMapper.softDeleteOtherActiveJourneys(customerId, journey.getServiceJourneyId());
		return journey;
	}

	/**
	 * 상세 진입 reconcile용: 요청에 {@code serviceJourneyId}가 있으면 포커스보다 그 행을 우선(명시 선택).
	 */
	public ServiceJourneyDto resolveHeadForReconcile(
			Long customerId, ServiceJourneyReconcileRequest request) {
		if (request != null && request.getServiceJourneyId() != null) {
			return serviceJourneyMapper.selectServiceJourneyByIdForCustomer(
					request.getServiceJourneyId(), customerId);
		}
		return resolveActiveJourneyHead(customerId);
	}

	/** 재트래킹: 특정 journey id가 오면 그걸, 아니면 현재 활성 헤더와 동일 규칙 */
	public ServiceJourneyDto resolveHeadForRetrack(
			Long customerId, ServiceJourneyRetrackRequest request) {
		if (request != null && request.getServiceJourneyId() != null) {
			return serviceJourneyMapper.selectServiceJourneyByIdForCustomer(
					request.getServiceJourneyId(), customerId);
		}
		return resolveActiveJourneyHead(customerId);
	}

	private ServiceJourneyDto createInitialJourneyWithDefaults(Long customerId) {
		try {
			serviceJourneyMapper.insertServiceJourney(customerId, CONTEXT_COMMON, null);
			ServiceJourneyDto inserted =
					serviceJourneyMapper.selectLatestActiveJourneyByCustomer(customerId);
			if (inserted == null) {
				throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
			}
			serviceJourneyMapper.insertDefaultJourneySteps(
					inserted.getServiceJourneyId(), CONTEXT_COMMON, null);
			serviceJourneyMapper.insertDefaultJourneyStepItems(inserted.getServiceJourneyId());
			seedFirstStepStartedAt(inserted.getServiceJourneyId());
			return inserted;
		} catch (DuplicateKeyException e) {
			ServiceJourneyDto existing =
					serviceJourneyMapper.selectLatestActiveJourneyByCustomer(customerId);
			if (existing == null) {
				throw e;
			}
			return existing;
		}
	}

	/** 신규 여정의 1스텝 시작 시각 시드 */
	private void seedFirstStepStartedAt(Long serviceJourneyId) {
		serviceJourneyMapper.updateJourneyStepStartedAtIfNull(
				serviceJourneyId, 1, LocalDateTime.now());
	}
}
