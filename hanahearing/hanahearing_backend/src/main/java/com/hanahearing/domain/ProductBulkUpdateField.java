package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 작업별 변경 필드·값 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateField {

	private Long productBulkUpdateFieldId;
	private Long productBulkUpdateId;
	private String fieldKey;
	private String fieldValue;
	private String valueType;
}
