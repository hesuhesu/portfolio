package com.hanahearing.newstatistics.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 상세 광고비 flat 조인 결과 (Mapper용)")
public class StatDetailAdRowData {

	@Schema(description = "신규 통계 광고비(채널) ID")
	private Long newStatisticsAdId;

	@Schema(description = "신규 통계 ID")
	private Long newStatisticsId;

	@Schema(description = "신규 통계 채널 ID")
	private Long newStatisticsChannelId;

	@Schema(description = "채널명")
	private String channelName;

	@Schema(description = "광고비(채널) 생성시간")
	private LocalDateTime adCreatedAt;

	@Schema(description = "광고비(채널) 업데이트시간")
	private LocalDateTime adUpdatedAt;

	@Schema(description = "신규 통계 광고비(플랫폼) ID")
	private Long newStatisticsAdSubId;

	@Schema(description = "신규 통계 플랫폼 ID")
	private Long newStatisticsPlatformId;

	@Schema(description = "플랫폼명")
	private String platformName;

	@Schema(description = "금액")
	private Long price;

	@Schema(description = "광고비(플랫폼) 생성시간")
	private LocalDateTime subCreatedAt;

	@Schema(description = "광고비(플랫폼) 업데이트시간")
	private LocalDateTime subUpdatedAt;
}
