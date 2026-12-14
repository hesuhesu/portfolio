package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatConfigUpdateRequest {

	@Schema(description = "통계 항목명", example = "환경별 만족도", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotBlank(message = "통계 항목명은 필수입니다.")
	private String statName;

	@Schema(description = "통계 타입 (AVG/COUNT)", example = "AVG", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotBlank(message = "통계 타입은 필수입니다.")
	private String statType;

	@Schema(description = "기준 질문 ID", example = "2", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "기준 질문은 필수입니다.")
	private Long groupQuestionId;

	@Schema(description = "척도 질문 ID (COUNT 타입이면 무시됨)", example = "7")
	private Long targetQuestionId;
}
