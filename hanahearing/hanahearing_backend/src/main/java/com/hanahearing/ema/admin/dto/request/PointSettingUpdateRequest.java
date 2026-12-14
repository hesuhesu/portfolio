package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PointSettingUpdateRequest {

	@Schema(description = "적립금 금액 (0 이상)", example = "150", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "금액은 필수입니다.")
	@Min(value = 0, message = "금액은 0 이상이어야 합니다.")
	private Long value;
}
