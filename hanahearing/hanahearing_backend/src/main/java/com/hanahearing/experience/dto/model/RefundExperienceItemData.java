package com.hanahearing.experience.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 취소 품목 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RefundExperienceItemData {

	@Schema(description = "재고 ID (선결제 품목의 경우 null 가능)")
	private Long inventoryId;

	@Schema(description = "재고 재등록 여부, 1-재등록 / 2-공장 반품 (선결제 품목의 경우 null 가능)")
	private Long refundType;

	@Schema(description = "비고")
	private String remark;
}
