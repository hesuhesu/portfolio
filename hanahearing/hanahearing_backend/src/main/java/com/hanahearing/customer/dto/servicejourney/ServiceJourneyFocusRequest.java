package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 고객 공유 포커스 저장 요청 — null은 해당 축 대표 없음(전체 PUT) */
@Data
public class ServiceJourneyFocusRequest {

	private Long experienceId;
	private Long saleId;
}
