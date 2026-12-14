package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "신규 통계 광고비(채널) 입력 Item")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertNewStatisticsAdItem {

	@Schema(description = "채널 ID", example = "1")
	@NotNull(message = "채널을 선택해주세요.")
	private Long newStatisticsChannelId;

	@Schema(description = "플랫폼 목록")
	@Valid
	private List<InsertNewStatisticsAdSubItem> subList;
}
