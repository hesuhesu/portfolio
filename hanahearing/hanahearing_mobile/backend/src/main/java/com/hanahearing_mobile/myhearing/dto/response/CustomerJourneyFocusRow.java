package com.hanahearing_mobile.myhearing.dto.response;

import lombok.Getter;
import lombok.Setter;

/** customer_journey_focus 대표 앵커(sale / experience) */
@Getter
@Setter
public class CustomerJourneyFocusRow {

	private Long experienceId;
	private Long saleId;
}
