package com.hanahearing.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 상품·필드별 일괄적용 변경 이력 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateChangeLog {

	private Long productBulkUpdateChangeLogId;
	private Long productBulkUpdateId;
	private Long productBulkUpdateTargetId;
	private Long productId;
	private String fieldKey;
	private String beforeValue;
	private String afterValue;
	private LocalDateTime createdAt;
}
