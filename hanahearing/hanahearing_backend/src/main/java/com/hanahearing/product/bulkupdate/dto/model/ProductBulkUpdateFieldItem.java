package com.hanahearing.product.bulkupdate.dto.model;

import com.hanahearing.product.bulkupdate.validation.ValidProductBulkUpdateField;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 변경 필드 항목 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ValidProductBulkUpdateField
public class ProductBulkUpdateFieldItem {

	@Schema(description = "product 컬럼명", example = "hq_price")
	@NotBlank(message = "필드명을 입력해주세요.")
	private String fieldKey;

	@Schema(description = "적용할 값 (문자열 직렬화)", example = "100000")
	@NotBlank(message = "적용할 값을 입력해주세요.")
	private String fieldValue;

	@Schema(description = "값 타입: BOOLEAN, BIGINT, DATE, STRING", example = "BIGINT")
	@NotBlank(message = "값 타입을 입력해주세요.")
	private String valueType;
}
