package com.hanahearing.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 상품 가격·프로모션 일괄적용 작업 헤더 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdate {

	private Long productBulkUpdateId;
	private String executionMode;
	private LocalDateTime scheduledAt;
	private String status;
	private Long requestedByUserId;
	/** 상세 조회 JOIN용 (DB 컬럼 아님) */
	private String requestedByLoginId;
	/** 상세 조회 JOIN용 (DB 컬럼 아님) */
	private String requestedByName;
	private Integer totalCount;
	private Integer successCount;
	private Integer failCount;
	private Integer skipCount;
	private LocalDateTime startedAt;
	private LocalDateTime completedAt;
	private String description;
	private String summaryMessage;
	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;
}
