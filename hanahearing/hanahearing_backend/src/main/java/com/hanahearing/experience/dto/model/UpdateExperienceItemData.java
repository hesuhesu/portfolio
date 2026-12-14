package com.hanahearing.experience.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 체험 품목 수정용 DTO — side/color/warranty/pay_amount만 갱신 */
@Schema(description = "체험 수정 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateExperienceItemData {

	@Schema(description = "체험 상세 ID")
	@NotNull(message = "체험 상세 ID가 없습니다.")
	@Min(value = 1, message = "체험 상세 ID가 없습니다.")
	private Long experienceDetailId;

	@Schema(description = "제품방향 (Lt/Rt)")
	private String side;

	@Schema(description = "보증일")
	private Integer warrantyPeriod;

	@Schema(description = "색상")
	private String color;

	@Schema(description = "품목 판매가")
	@NotNull(message = "판매가를 입력해주세요.")
	private Long payAmount;
}
