package com.hanahearing.customer.service.servicejourney.integration;

import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.experience.dto.ExperienceTypeEnum;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 현장청음(ONSITE) T 취소 후, 남은 카드가 없으면 스텝6 체크만 해제 */
@Component
@RequiredArgsConstructor
public class OnsiteExperienceChecklistHook {

	private final ServiceJourneyMapper serviceJourneyMapper;

	/**
	 * 취소된 건이 ONSITE이고 같은 고객의 미취소 ONSITE가 0건이면
	 * 「현장청음(카드생성)」을 끈다. 스텝 완료는 바꾸지 않는다.
	 */
	public void uncheckPreferenceIfNoRemainingOnsite(Long customerId, String experienceType) {
		if (customerId == null || !ExperienceTypeEnum.ONSITE.getCode().equals(experienceType)) {
			return;
		}
		Integer remains = serviceJourneyMapper.existsOnsiteExperienceForCustomer(customerId);
		if (remains != null && remains > 0) {
			return;
		}
		serviceJourneyMapper.uncheckOnsiteHearingPreferenceItems(customerId);
	}
}
