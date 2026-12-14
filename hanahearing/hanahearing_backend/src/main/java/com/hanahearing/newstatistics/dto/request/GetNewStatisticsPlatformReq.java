package com.hanahearing.newstatistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 플랫폼 목록 조회 Req")
public class GetNewStatisticsPlatformReq {

	@Schema(description = "채널 ID (필터)", example = "1")
	private Long channelId;
}
