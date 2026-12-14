package com.hanahearing_mobile.mycare.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.mycare.dto.CareJourneyRow;
import com.hanahearing_mobile.mycare.dto.CareJourneyStepRow;
import com.hanahearing_mobile.mycare.dto.response.CareJourneyStepResponse;
import com.hanahearing_mobile.mycare.dto.response.GetCareJourneyResponse;
import com.hanahearing_mobile.mycare.mapper.CareJourneyMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 케어 여정 조회 — JWT code → customerId → service_journey read-only */
@Service
@RequiredArgsConstructor
public class CareJourneyService {

	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final CareJourneyMapper careJourneyMapper;

	@Transactional(readOnly = true)
	public GetCareJourneyResponse getCareJourney(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		CareJourneyRow head = careJourneyMapper.selectLatestActiveJourneyByCustomer(customerId);
		if (head == null) {
			return GetCareJourneyResponse.builder().build();
		}

		List<CareJourneyStepRow> stepRows =
				careJourneyMapper.selectJourneySteps(head.getServiceJourneyId());
		List<CareJourneyStepResponse> steps = stepRows.stream().map(this::toStepResponse).toList();

		return GetCareJourneyResponse.builder()
				.serviceJourneyId(head.getServiceJourneyId())
				.currentStepNo(head.getCurrentStepNo())
				.completedAt(head.getCompletedAt())
				.steps(steps)
				.build();
	}

	private CareJourneyStepResponse toStepResponse(CareJourneyStepRow row) {
		return CareJourneyStepResponse.builder()
				.stepNo(row.getStepNo())
				.scheduledDate(row.getScheduledDate())
				.stepMemo(row.getStepMemo())
				.startedAt(row.getStartedAt())
				.completedAt(row.getCompletedAt())
				.build();
	}
}
