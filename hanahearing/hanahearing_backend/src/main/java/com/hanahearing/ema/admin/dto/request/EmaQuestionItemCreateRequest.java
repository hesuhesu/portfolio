package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EmaQuestionItemCreateRequest {

	@Schema(description = "문항 텍스트", example = "네, 착용 중이에요", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotBlank(message = "문항 텍스트는 필수입니다.")
	private String text;

	@Schema(description = "척도 값 (월간 리포트 통계용)", example = "0")
	@NotNull(message = "척도 값은 필수입니다.")
	private Integer value = 0;

	@Schema(hidden = true)
	private Long emaQuestionItemId;
}
