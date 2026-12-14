package com.hanahearing.experience.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "체험 등록 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertExperienceItemData {

	@Schema(description = "체험 상세ID", hidden = true)
	private Long experienceDetailId;

	@Schema(description = "재고 ID (선결제 시 null 가능)")
	private Long inventoryId;

	@Schema(description = "상품ID")
	@NotNull(message = "상품 ID가 없습니다.")
	@Min(value = 1, message = "상품 ID가 없습니다.")
	private Long productId;

	@Schema(description = "방향 (Lt/Rt, 선결제·방향 없음 상품은 빈 문자열)")
	private String side;

	@Schema(description = "색상 (선결제는 주문 후 입력)")
	private String color = "";

	@Schema(description = "체험ID", hidden = true)
	private Long experienceId;

	@Schema(hidden = true)
	private Integer warrantyPeriod;

	@Schema(hidden = true)
	private String taxType;

	@Schema(description = "품목 판매가")
	private Long payAmount;
}
