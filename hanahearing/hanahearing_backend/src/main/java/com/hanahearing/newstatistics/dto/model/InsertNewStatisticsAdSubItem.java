package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "신규 통계 광고비(플랫폼) 입력 Item")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertNewStatisticsAdSubItem {

	@Schema(description = "플랫폼 ID", example = "1")
	@NotNull(message = "플랫폼을 선택해주세요.")
	private Long newStatisticsPlatformId;

	@Schema(description = "금액", example = "500000")
	@NotNull(message = "금액을 입력해주세요.")
	private Long price;
}
