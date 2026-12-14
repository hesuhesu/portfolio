package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatDataResponse {

	@Schema(description = "통계 설정 ID", example = "1")
	private Long statConfigId;

	@Schema(description = "통계 항목명", example = "환경별 만족도")
	private String statName;

	@Schema(description = "통계 타입 (AVG/COUNT)", example = "AVG")
	private String statType;

	@Schema(description = "통계 데이터 목록")
	private List<StatDataItemResponse> items;
}
