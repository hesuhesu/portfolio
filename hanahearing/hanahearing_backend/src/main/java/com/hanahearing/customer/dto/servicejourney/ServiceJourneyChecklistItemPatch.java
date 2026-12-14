package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 스텝 체크리스트 PATCH 항목 1건 */
@Data
public class ServiceJourneyChecklistItemPatch {

	private Long journeyStepItemId;
	private Boolean checked;
}
