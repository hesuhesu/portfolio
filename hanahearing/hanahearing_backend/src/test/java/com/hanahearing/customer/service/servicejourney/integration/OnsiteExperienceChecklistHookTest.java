package com.hanahearing.customer.service.servicejourney.integration;

import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.experience.dto.ExperienceTypeEnum;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.mockito.Mockito.*;

/** 마지막 현장청음 T 취소 시 스텝6 체크만 해제하는지 */
class OnsiteExperienceChecklistHookTest {

	@Test
	@DisplayName("고객 id가 없으면 조회와 해제를 하지 않는다")
	void skipWhenCustomerIdNull() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		OnsiteExperienceChecklistHook hook = new OnsiteExperienceChecklistHook(mapper);

		hook.uncheckPreferenceIfNoRemainingOnsite(null, ExperienceTypeEnum.ONSITE.getCode());

		verifyNoInteractions(mapper);
	}

	@Test
	@DisplayName("현장청음이 아니면 조회와 해제를 하지 않는다")
	void skipWhenNotOnsite() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		OnsiteExperienceChecklistHook hook = new OnsiteExperienceChecklistHook(mapper);

		for (String type : List.of(
				ExperienceTypeEnum.EXP.getCode(),
				ExperienceTypeEnum.RENT.getCode())) {
			hook.uncheckPreferenceIfNoRemainingOnsite(9L, type);
		}
		hook.uncheckPreferenceIfNoRemainingOnsite(9L, null);

		verifyNoInteractions(mapper);
	}

	@Test
	@DisplayName("미취소 현장청음이 남아 있으면 체크를 유지한다")
	void keepCheckedWhenAnotherOnsiteRemains() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(9L)).thenReturn(1);
		OnsiteExperienceChecklistHook hook = new OnsiteExperienceChecklistHook(mapper);

		hook.uncheckPreferenceIfNoRemainingOnsite(9L, ExperienceTypeEnum.ONSITE.getCode());

		verify(mapper).existsOnsiteExperienceForCustomer(9L);
		verify(mapper, never()).uncheckOnsiteHearingPreferenceItems(9L);
	}

	@Test
	@DisplayName("미취소 현장청음이 0건이면 항목만 해제한다")
	void uncheckWhenNoneRemain() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(9L)).thenReturn(0);
		OnsiteExperienceChecklistHook hook = new OnsiteExperienceChecklistHook(mapper);

		hook.uncheckPreferenceIfNoRemainingOnsite(9L, ExperienceTypeEnum.ONSITE.getCode());

		verify(mapper).uncheckOnsiteHearingPreferenceItems(9L);
	}

	@Test
	@DisplayName("잔여 조회가 null이면 0건과 같이 항목을 해제한다")
	void uncheckWhenExistsReturnsNull() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(9L)).thenReturn(null);
		OnsiteExperienceChecklistHook hook = new OnsiteExperienceChecklistHook(mapper);

		hook.uncheckPreferenceIfNoRemainingOnsite(9L, ExperienceTypeEnum.ONSITE.getCode());

		verify(mapper).uncheckOnsiteHearingPreferenceItems(9L);
	}
}
