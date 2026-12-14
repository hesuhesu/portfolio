package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 스텝7 계약서·완료증 상세보기 — 고객 소유 판매 선택 옵션 */
@Data
public class ServiceJourneyDocsPreviewSaleDto {

	private Long saleId;
	private String saleDate;
	private String saleStatus;
}
