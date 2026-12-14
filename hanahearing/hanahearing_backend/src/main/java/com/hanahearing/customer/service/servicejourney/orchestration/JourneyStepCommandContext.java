package com.hanahearing.customer.service.servicejourney.orchestration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;

/** 스텝 명령 처리에 필요한 활성 여정/스텝 컨텍스트 묶음 */
public record JourneyStepCommandContext(
		ServiceJourneyDto head,
		ServiceJourneyStepDto step,
		Long serviceJourneyId,
		int stepNo) {}
