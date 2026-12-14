package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** 스텝·템플릿별 활성 첨부 개수 (FILE_MIN_COUNT 등) */
@Data
public class ServiceJourneyAttachmentCountRow {

	private Long journeyStepId;
	private Long templateItemId;
	private Integer cnt;
}
