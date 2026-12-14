package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
public class PointSettingBulkUpdateRequest {

	@NotEmpty
	@Valid
	@Schema(description = "수정할 적립금 정책 목록 (4건 고정)")
	private List<PointSettingItem> items;

	@Data
	public static class PointSettingItem {

		@NotBlank
		@Schema(description = "정책명 (PK)", example = "EMA_COMPLETE")
		private String policyName;

		@NotNull
		@Min(0)
		@Schema(description = "적립금 금액", example = "150")
		private Long value;
	}
}