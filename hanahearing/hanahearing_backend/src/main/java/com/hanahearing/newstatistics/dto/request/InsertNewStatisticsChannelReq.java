package com.hanahearing.newstatistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "신규 통계 채널 등록 Req")
public class InsertNewStatisticsChannelReq {

	@Schema(description = "채널명", example = "검색엔진")
	@NotEmpty(message = "채널명을 입력해주세요.")
	private String name;
}
