package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;

/** 서비스 여정 본문 응답 */
@Data
public class ServiceJourneyDto {

	private Long serviceJourneyId;
	private Long customerId;
	private Long saleId;
	private Long experienceId;
	/** 스텝7 상세보기용 — 기본 선택 판매(PAID 우선). 대표설정 무관 */
	private Long docsPreviewSaleId;
	/** 스텝7 상세보기용 — 고객 소유 판매 목록(셀렉트) */
	private List<ServiceJourneyDocsPreviewSaleDto> docsPreviewSales = new ArrayList<>();
	private Integer currentStepNo;
	private LocalDateTime completedAt;
	private List<ServiceJourneyStepDto> steps = new ArrayList<>();
}
