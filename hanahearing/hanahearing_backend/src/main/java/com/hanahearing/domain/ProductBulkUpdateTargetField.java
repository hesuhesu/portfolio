package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 대상 상품별 변경 필드 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateTargetField {

	private Long productBulkUpdateTargetFieldId;
	private Long productBulkUpdateTargetId;
	private String fieldKey;
	private String fieldValue;
	private String valueType;
}
