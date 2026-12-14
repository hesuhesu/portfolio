package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "채널별 플랫폼 통합 조회 항목")
public class ChannelWithPlatformsItem {

	@Schema(description = "채널 ID", example = "1")
	private Long channelId;

	@Schema(description = "채널명", example = "검색광고")
	private String channelName;

	@Schema(description = "소속 플랫폼 목록")
	private List<PlatformItem> platforms;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@Schema(description = "플랫폼 요약 정보")
	public static class PlatformItem {

		@Schema(description = "플랫폼 ID", example = "1")
		private Long platformId;

		@Schema(description = "플랫폼명", example = "네이버")
		private String platformName;
	}
}
