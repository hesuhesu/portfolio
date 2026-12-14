package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EmaQuestionItemToggleActiveRequest {

	@Schema(description = "활성 여부", example = "false", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "활성 여부는 필수입니다.")
	private Boolean isActive;
}
