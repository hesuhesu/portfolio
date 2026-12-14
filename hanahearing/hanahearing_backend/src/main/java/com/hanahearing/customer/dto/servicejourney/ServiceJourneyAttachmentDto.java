package com.hanahearing.customer.dto.servicejourney;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Data;

/** 스텝 첨부 파일 메타 */
@Data
public class ServiceJourneyAttachmentDto {

	private Long attachmentId;
	/** 삭제 시 reconcile용 — JSON 응답에서 제외 */
	@JsonIgnore
	private Long serviceJourneyId;
	/** 첨부가 속한 스텝 번호(1~12) — 서버 검증용 */
	private Integer stepNo;
	private Long journeyStepId;
	private Long templateItemId;
	private String fileKey;
	private String fileUrl;
	private String originalFilename;
	private Long fileSize;
}
