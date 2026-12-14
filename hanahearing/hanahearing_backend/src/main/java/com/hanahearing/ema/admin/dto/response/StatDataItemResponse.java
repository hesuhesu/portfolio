package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatDataItemResponse {

	@Schema(description = "그룹 라벨 (기준 질문 문항 내용)", example = "음식점")
	private String groupLabel;

	@Schema(description = "통계값 (AVG: 평균 척도, COUNT: null)", example = "3.5")
	private Double value;

	@Schema(description = "응답 수", example = "15")
	private Integer responseCount;
}
