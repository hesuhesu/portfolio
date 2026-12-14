package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyFocusRequest;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/**
 * 고객 서비스여정 포커스 저장 전담.
 *
 * <p>2026-10: 대표설정 전환 시 아카이브/스텝 복원·리셋으로 진행이 되돌아가던 경로를 제거.
 * journey_step 은 COMMON 고정·고객 단위 자동체크 정책. 포커스 행만 upsert/delete 한다.
 */
@Component
@RequiredArgsConstructor
public class ServiceJourneyFocusTransitionUseCase {

	private final ServiceJourneyMapper serviceJourneyMapper;

	/**
	 * 고객 공유 포커스 저장/해제.
	 * 체험·판매 대표 각각(null이면 해당 축 없음), 둘 다 null이면 행 삭제.
	 * 스텝 진행(journey_step)·헤더 앵커·아카이브는 변경하지 않는다.
	 */
	public void putJourneyFocus(Long customerId, Long userId, ServiceJourneyFocusRequest request) {
		if (request == null) {
			serviceJourneyMapper.deleteCustomerJourneyFocus(customerId);
			return;
		}
		Long nextExperienceId = request.getExperienceId();
		Long nextSaleId = request.getSaleId();
		if (nextExperienceId == null && nextSaleId == null) {
			serviceJourneyMapper.deleteCustomerJourneyFocus(customerId);
			return;
		}

		validateFocusOwnership(customerId, nextExperienceId, nextSaleId);
		serviceJourneyMapper.upsertCustomerJourneyFocus(
				customerId, nextExperienceId, nextSaleId, userId);
	}

	/** 포커스에 넣은 체험·판매 ID가 모두 해당 고객 소유인지 검증 */
	private void validateFocusOwnership(Long customerId, Long experienceId, Long saleId) {
		if (saleId != null) {
			Integer exists = serviceJourneyMapper.existsSaleForCustomer(customerId, saleId);
			if (exists == null || exists == 0) {
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}
		if (experienceId != null) {
			Integer exists = serviceJourneyMapper.existsExperienceForCustomer(customerId, experienceId);
			if (exists == null || exists == 0) {
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}
	}
}
