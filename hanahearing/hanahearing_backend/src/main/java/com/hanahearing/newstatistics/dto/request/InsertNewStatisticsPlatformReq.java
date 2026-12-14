package com.hanahearing.newstatistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 플랫폼 등록 Req")
public class InsertNewStatisticsPlatformReq {

	@Schema(description = "채널 ID", example = "1")
	@NotNull(message = "채널을 선택해주세요.")
	private Long newStatisticsChannelId;

	@Schema(description = "플랫폼명", example = "구글")
	@NotEmpty(message = "플랫폼명을 입력해주세요.")
	private String name;
}
