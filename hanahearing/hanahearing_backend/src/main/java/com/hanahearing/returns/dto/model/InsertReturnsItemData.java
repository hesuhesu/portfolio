package com.hanahearing.returns.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "반품 등록 Req 품목 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertReturnsItemData {

	@Schema(description = "재고 ID")
	private Long inventoryId;

	@Schema(description = "반품 품목 비고")
	private String remark;

}
