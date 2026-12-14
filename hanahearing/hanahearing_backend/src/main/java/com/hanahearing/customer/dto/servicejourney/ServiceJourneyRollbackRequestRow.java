package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDateTime;
import lombok.Data;

/** 여정 롤백 요청 목록/상세 행 */
@Data
public class ServiceJourneyRollbackRequestRow {
	private Long rollbackRequestId;
	private Long serviceJourneyId;
	private Long journeyStepId;
	private Long customerId;
	private String customerName;
	private String customerAlias;
	private Long franchiseId;
	private String franchiseName;
	private Integer stepNo;
	private String status;
	private String requestReason;
	private Long requestedBy;
	private String requestedByName;
	private LocalDateTime requestedAt;
	private Long reviewedBy;
	private String reviewedByName;
	private LocalDateTime reviewedAt;
	private String reviewMemo;
	private Integer currentStepNo;
}
