package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 플랫폼 Item")
public class NewStatisticsPlatformItem {

	@Schema(description = "플랫폼 ID")
	private Long newStatisticsPlatformId;

	@Schema(description = "채널 ID")
	private Long newStatisticsChannelId;

	@Schema(description = "채널명")
	private String channelName;

	@Schema(description = "플랫폼명")
	private String name;

	@Schema(description = "생성시간")
	private LocalDateTime createdAt;

	@Schema(description = "업데이트시간")
	private LocalDateTime updatedAt;
}
