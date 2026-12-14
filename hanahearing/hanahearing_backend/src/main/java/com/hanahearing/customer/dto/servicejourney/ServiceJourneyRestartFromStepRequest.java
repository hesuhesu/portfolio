package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 판매 제품 변경 등 — 지정 스텝부터 여정 구간 초기화 */
@Data
public class ServiceJourneyRestartFromStepRequest {

	/** 기본 8(착용). 1~12 */
	private Integer fromStepNo;
}
