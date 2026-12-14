package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** POST retrack — 생략 시 활성 여정(포커스·COMMON 동일 규칙) */
@Data
public class ServiceJourneyRetrackRequest {

	private Long serviceJourneyId;
}
