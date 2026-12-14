package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 고객 공유 포커스 응답 — 체험·판매 대표 각각(동시 설정 가능) */
@Data
public class ServiceJourneyFocusDto {

	private Long experienceId;
	private Long saleId;
}
